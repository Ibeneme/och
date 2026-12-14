import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { verifyOtpHash } from "@/src/lib/auth/otp";
import { hashPassword } from "@/src/lib/auth/password";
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

const MAX_RESET_ATTEMPTS = 5;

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

    if (!admin || admin.status === "revoked") {
      return NextResponse.json(
        { error: "Invalid email or revoked account." },
        { status: 401 }
      );
    }

    if (
      !admin.resetCodeHash ||
      !admin.resetCodeSalt ||
      !admin.resetCodeExpiresAt
    ) {
      return NextResponse.json(
        {
          error:
            "No active password reset request found. Please request a new reset code.",
        },
        { status: 400 }
      );
    }

    if (admin.resetCodeAttempts >= MAX_RESET_ATTEMPTS) {
      admin.resetCodeHash = null;
      admin.resetCodeSalt = null;
      admin.resetCodeExpiresAt = null;
      await admin.save();
      return NextResponse.json(
        { error: "Too many failed attempts. Please request a new reset code." },
        { status: 429 }
      );
    }

    if (new Date(admin.resetCodeExpiresAt).getTime() < Date.now()) {
      admin.resetCodeHash = null;
      admin.resetCodeSalt = null;
      admin.resetCodeExpiresAt = null;
      await admin.save();
      return NextResponse.json(
        { error: "Reset code has expired. Please request a new one." },
        { status: 400 }
      );
    }

    const valid = verifyOtpHash(code, admin.resetCodeHash, admin.resetCodeSalt);
    if (!valid) {
      admin.resetCodeAttempts = (admin.resetCodeAttempts || 0) + 1;
      await admin.save();
      const remaining = Math.max(0, MAX_RESET_ATTEMPTS - admin.resetCodeAttempts);
      return NextResponse.json(
        {
          error:
            remaining > 0
              ? `Incorrect reset code. ${remaining} attempt(s) remaining.`
              : "Too many failed attempts. Please request a new reset code.",
        },
        { status: 401 }
      );
    }

    // Update password, clear reset code, activate & issue 2+ year session
    const { hash, salt } = hashPassword(newPassword);
    admin.passwordHash = hash;
    admin.passwordSalt = salt;
    admin.resetCodeHash = null;
    admin.resetCodeSalt = null;
    admin.resetCodeExpiresAt = null;
    admin.resetCodeAttempts = 0;
    admin.status = "active";
    admin.lastLoginAt = new Date();
    await admin.save();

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
