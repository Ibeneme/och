import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import {
  generateSixDigitOtp,
  getOtpTtlMinutes,
  hashOtp,
} from "@/src/lib/auth/otp";
import { sendAdminInviteEmail } from "@/src/lib/mail/zoho";

const InviteAdminSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  role: z.enum(["super_admin", "admin", "editor"]).default("admin"),
});

export async function GET() {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  await connectToDatabase();
  const admins = await AdminUser.find({})
    .select("-otpHash -otpSalt")
    .sort({ createdAt: 1 })
    .lean();

  return NextResponse.json({
    admins: admins.map((a) => ({
      id: String(a._id),
      email: a.email,
      name: a.name,
      role: a.role,
      status: a.status,
      lastLoginAt: a.lastLoginAt,
      invitedBy: a.invitedBy,
      createdAt: a.createdAt,
    })),
  });
}

export async function POST(request: Request) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  if (session.role === "editor") {
    return NextResponse.json(
      { error: "Only Admins and Super Admins can invite new administrators." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = InviteAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const { name, role } = parsed.data;

    if (role === "super_admin" && session.role !== "super_admin") {
      return NextResponse.json(
        { error: "Only a Super Admin can grant the Super Admin role." },
        { status: 403 }
      );
    }

    await connectToDatabase();

    const otp = generateSixDigitOtp();
    const { hash, salt } = hashOtp(otp);
    const expiresAt = new Date(Date.now() + getOtpTtlMinutes() * 60 * 1000);

    let admin = await AdminUser.findOne({ email });
    if (admin) {
      if (admin.status !== "revoked") {
        return NextResponse.json(
          { error: "An administrator with this email already exists." },
          { status: 409 }
        );
      }
      admin.name = name;
      admin.role = role;
      admin.status = "invited";
      admin.invitedBy = session.email;
      admin.otpHash = hash;
      admin.otpSalt = salt;
      admin.otpExpiresAt = expiresAt;
      admin.otpAttempts = 0;
      await admin.save();
    } else {
      admin = await AdminUser.create({
        email,
        name,
        role,
        status: "invited",
        invitedBy: session.email,
        otpHash: hash,
        otpSalt: salt,
        otpExpiresAt: expiresAt,
        otpAttempts: 0,
      });
    }

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://www.onecommunityhomehealth.com"
    ).replace(/\/$/, "");

    let emailSent = true;
    let emailError: string | null = null;
    try {
      await sendAdminInviteEmail({
        to: admin.email,
        name: admin.name,
        invitedBy: `${session.name} (${session.email})`,
        role: admin.role,
        siteUrl,
        loginUrl: `${siteUrl}/admin/login`,
        initialOtp: otp,
      });
    } catch (mailErr) {
      emailSent = false;
      emailError =
        mailErr instanceof Error ? mailErr.message : "Failed to send email";
      console.error("[Admin Users] Invite email error:", mailErr);
    }

    return NextResponse.json(
      {
        ok: true,
        emailSent,
        emailError,
        admin: {
          id: String(admin._id),
          email: admin.email,
          name: admin.name,
          role: admin.role,
          status: admin.status,
          lastLoginAt: admin.lastLoginAt,
          invitedBy: admin.invitedBy,
          createdAt: admin.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Admin Users] POST error:", err);
    return NextResponse.json(
      { error: "Failed to invite administrator." },
      { status: 500 }
    );
  }
}
