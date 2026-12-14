import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import {
  generateTemporaryPassword,
  hashPassword,
} from "@/src/lib/auth/password";
import { sendAdminInviteEmail } from "@/src/lib/mail/zoho";

const InviteAdminSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  role: z.enum(["super_admin", "admin", "editor"]).default("super_admin"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128)
    .optional()
    .or(z.literal("")),
});

export async function GET() {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  await connectToDatabase();
  const admins = await AdminUser.find({})
    .select("-otpHash -otpSalt -passwordHash -passwordSalt -resetCodeHash -resetCodeSalt")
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
      { error: "Only Owners and Admins can invite new administrators." },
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
        { error: "Only an Owner (Super Admin) can grant Owner access." },
        { status: 403 }
      );
    }

    await connectToDatabase();

    const tempPassword =
      parsed.data.password && parsed.data.password.trim().length >= 8
        ? parsed.data.password.trim()
        : generateTemporaryPassword();
    const { hash: passwordHash, salt: passwordSalt } =
      hashPassword(tempPassword);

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
      admin.status = "active";
      admin.invitedBy = session.email;
      admin.passwordHash = passwordHash;
      admin.passwordSalt = passwordSalt;
      await admin.save();
    } else {
      admin = await AdminUser.create({
        email,
        name,
        role,
        status: "active",
        invitedBy: session.email,
        passwordHash,
        passwordSalt,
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
        temporaryPassword: tempPassword,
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
        temporaryPassword: tempPassword,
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
