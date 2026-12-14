import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { generateSixDigitOtp, hashOtp } from "@/src/lib/auth/otp";
import { sendPasswordResetEmail } from "@/src/lib/mail/zoho";

const ForgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

const RESET_TTL_MINUTES = 15;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = ForgotPasswordSchema.safeParse(body);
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
            "Access for this account has been revoked. Contact an active owner.",
        },
        { status: 403 }
      );
    }

    const code = generateSixDigitOtp();
    const { hash, salt } = hashOtp(code);
    const expiresAt = new Date(Date.now() + RESET_TTL_MINUTES * 60 * 1000);

    admin.resetCodeHash = hash;
    admin.resetCodeSalt = salt;
    admin.resetCodeExpiresAt = expiresAt;
    admin.resetCodeAttempts = 0;
    await admin.save();

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://www.onecommunityhomehealth.com"
    ).replace(/\/$/, "");
    const resetUrl = `${siteUrl}/admin/reset-password?email=${encodeURIComponent(
      admin.email
    )}&code=${encodeURIComponent(code)}`;

    await sendPasswordResetEmail({
      to: admin.email,
      name: admin.name,
      code,
      resetUrl,
      siteUrl,
      expiresMinutes: RESET_TTL_MINUTES,
    });

    return NextResponse.json({
      ok: true,
      email: admin.email,
      expiresMinutes: RESET_TTL_MINUTES,
      message: `A 6-digit password reset code and link have been sent to ${admin.email}.`,
    });
  } catch (err) {
    console.error("[Auth] forgot-password error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? `Failed to send password reset email: ${err.message}`
            : "Failed to send password reset email.",
      },
      { status: 500 }
    );
  }
}
