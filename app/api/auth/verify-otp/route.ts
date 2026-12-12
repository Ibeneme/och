import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { verifyOtpHash } from "@/src/lib/auth/otp";
import {
  ADMIN_COOKIE_NAME,
  getSessionTtlSeconds,
  signAdminToken,
} from "@/src/lib/auth/jwt";

const VerifyOtpSchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the 6-digit verification code."),
});

const MAX_OTP_ATTEMPTS = 5;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = VerifyOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const code = parsed.data.otp;

    await ensureSeeded();
    await connectToDatabase();

    const admin = await AdminUser.findOne({
      $or: [{ email: normalizedEmail }, { aliases: normalizedEmail }],
    });

    if (!admin || admin.status === "revoked") {
      return NextResponse.json(
        { error: "Invalid credentials or revoked account." },
        { status: 401 }
      );
    }

    if (!admin.otpHash || !admin.otpSalt || !admin.otpExpiresAt) {
      return NextResponse.json(
        { error: "No active verification code found. Please request a new code." },
        { status: 400 }
      );
    }

    if (admin.otpAttempts >= MAX_OTP_ATTEMPTS) {
      admin.otpHash = null;
      admin.otpSalt = null;
      admin.otpExpiresAt = null;
      await admin.save();
      return NextResponse.json(
        { error: "Too many failed attempts. Please request a new verification code." },
        { status: 429 }
      );
    }

    if (new Date(admin.otpExpiresAt).getTime() < Date.now()) {
      admin.otpHash = null;
      admin.otpSalt = null;
      admin.otpExpiresAt = null;
      await admin.save();
      return NextResponse.json(
        { error: "Verification code has expired. Please request a new code." },
        { status: 400 }
      );
    }

    const isValid = verifyOtpHash(code, admin.otpHash, admin.otpSalt);
    if (!isValid) {
      admin.otpAttempts = (admin.otpAttempts || 0) + 1;
      await admin.save();
      const remaining = Math.max(0, MAX_OTP_ATTEMPTS - admin.otpAttempts);
      return NextResponse.json(
        {
          error:
            remaining > 0
              ? `Incorrect verification code. ${remaining} attempt(s) remaining.`
              : "Too many failed attempts. Please request a new code.",
        },
        { status: 401 }
      );
    }

    // Success: clear OTP, activate invited account, record login
    admin.otpHash = null;
    admin.otpSalt = null;
    admin.otpExpiresAt = null;
    admin.otpAttempts = 0;
    admin.status = "active";
    admin.lastLoginAt = new Date();
    await admin.save();

    const token = await signAdminToken({
      id: String(admin._id),
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    const response = NextResponse.json({
      ok: true,
      admin: {
        id: String(admin._id),
        email: admin.email,
        name: admin.name,
        role: admin.role,
        status: admin.status,
        lastLoginAt: admin.lastLoginAt,
      },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: getSessionTtlSeconds(),
    });

    return response;
  } catch (err) {
    console.error("[Auth] verify-otp error:", err);
    return NextResponse.json(
      { error: "Verification failed. Please try again." },
      { status: 500 }
    );
  }
}
