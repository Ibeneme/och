import { after, NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { claimCodeRequest } from "@/src/lib/auth/limits";
import { generateSixDigitOtp, hashOtp } from "@/src/lib/auth/otp";
import { sendPasswordResetEmail } from "@/src/lib/mail/zoho";

const ForgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

const RESET_TTL_MINUTES = 15;

async function sendResetCode(email: string) {
  await ensureSeeded();
  await connectToDatabase();

  const admin = await AdminUser.findOne({
    $or: [{ email }, { aliases: email }],
  });
  if (!admin || admin.status === "revoked") return;
  if (!(await claimCodeRequest(admin._id))) return;

  const code = generateSixDigitOtp();
  const { hash, salt } = hashOtp(code);

  await AdminUser.updateOne(
    { _id: admin._id },
    {
      $set: {
        resetCodeHash: hash,
        resetCodeSalt: salt,
        resetCodeExpiresAt: new Date(Date.now() + RESET_TTL_MINUTES * 60 * 1000),
        resetCodeAttempts: 0,
      },
    }
  );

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
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = ForgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid email address." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();

  // The lookup and the email happen after the answer is sent, so neither the
  // words nor the wait show whether this email has an account.
  after(async () => {
    try {
      await sendResetCode(email);
    } catch (err) {
      console.error("[Auth] forgot-password error:", err);
    }
  });

  return NextResponse.json({
    ok: true,
    email,
    expiresMinutes: RESET_TTL_MINUTES,
    message: `If ${email} has an account, a 6-digit code is on its way. It works for ${RESET_TTL_MINUTES} minutes. Check your spam folder if you don't see it.`,
  });
}
