import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import {
  generateSixDigitOtp,
  getOtpTtlMinutes,
  hashOtp,
} from "@/src/lib/auth/otp";
import { sendAdminOtpEmail } from "@/src/lib/mail/zoho";

const RequestOtpSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = RequestOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase();

    await ensureSeeded();
    await connectToDatabase();

    const admin = await AdminUser.findOne({
      $or: [{ email: normalizedEmail }, { aliases: normalizedEmail }],
    });

    if (!admin) {
      return NextResponse.json(
        {
          error:
            "No administrator account is registered for this email address.",
        },
        { status: 404 }
      );
    }

    if (admin.status === "revoked") {
      return NextResponse.json(
        {
          error:
            "Access for this administrator account has been revoked. Contact a super admin.",
        },
        { status: 403 }
      );
    }

    const otp = generateSixDigitOtp();
    const { hash, salt } = hashOtp(otp);
    const expiresMinutes = getOtpTtlMinutes();
    const expiresAt = new Date(Date.now() + expiresMinutes * 60 * 1000);

    admin.otpHash = hash;
    admin.otpSalt = salt;
    admin.otpExpiresAt = expiresAt;
    admin.otpAttempts = 0;
    await admin.save();

    await sendAdminOtpEmail({
      to: admin.email,
      name: admin.name,
      otp,
      expiresMinutes,
    });

    return NextResponse.json({
      ok: true,
      email: admin.email,
      expiresMinutes,
      message: `A 6-digit verification code has been sent to ${admin.email}.`,
    });
  } catch (err) {
    console.error("[Auth] request-otp error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? `Failed to send verification code: ${err.message}`
            : "Failed to send verification code.",
      },
      { status: 500 }
    );
  }
}
