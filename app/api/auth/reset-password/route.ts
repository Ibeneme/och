import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { verifyOtpHash } from "@/src/lib/auth/otp";
import { claimResetAttempt, clearLoginAttempts } from "@/src/lib/auth/limits";
import { endOtherSessionsFrom, hashPassword } from "@/src/lib/auth/password";
import {
  ADMIN_COOKIE_NAME,
  getSessionTtlSeconds,
  signAdminToken,
} from "@/src/lib/auth/jwt";

const ResetPasswordSchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the 6-digit reset code."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters long.")
    .max(128, "Password is too long."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = ResetPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const { code, newPassword } = parsed.data;

    await ensureSeeded();
    await connectToDatabase();

    const admin = await AdminUser.findOne({
      $or: [{ email: normalizedEmail }, { aliases: normalizedEmail }],
    });

    // One answer for a wrong email, no code, an old code, a wrong code or too
    // many tries, so the form doesn't show which emails have accounts.
    const codeIsGood =
      admin &&
      admin.status !== "revoked" &&
      admin.resetCodeHash &&
      admin.resetCodeSalt &&
      admin.resetCodeExpiresAt &&
      new Date(admin.resetCodeExpiresAt).getTime() > Date.now() &&
      (await claimResetAttempt(admin._id)) &&
      verifyOtpHash(code, admin.resetCodeHash, admin.resetCodeSalt);
    if (!codeIsGood) {
      return NextResponse.json(
        {
          error:
            "That code didn't work. It may be mistyped or expired. After 5 wrong tries, request a new code.",
        },
        { status: 401 }
      );
    }

    // Update password, clear the reset code, sign out other devices, sign in here
    const { hash, salt } = hashPassword(newPassword);
    admin.passwordHash = hash;
    admin.passwordSalt = salt;
    admin.resetCodeHash = null;
    admin.resetCodeSalt = null;
    admin.resetCodeExpiresAt = null;
    admin.sessionsValidFrom = endOtherSessionsFrom();
    admin.status = "active";
    admin.lastLoginAt = new Date();
    await admin.save();
    await clearLoginAttempts(admin._id);

    const token = await signAdminToken({
      id: String(admin._id),
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    const maxAge = getSessionTtlSeconds();
    const response = NextResponse.json({
      ok: true,
      message: "Password reset successfully. Signing you in...",
      admin: {
        id: String(admin._id),
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge,
      expires: new Date(Date.now() + maxAge * 1000),
    });

    return response;
  } catch (err) {
    console.error("[Auth] reset-password error:", err);
    return NextResponse.json(
      { error: "Failed to reset password. Please try again." },
      { status: 500 }
    );
  }
}
