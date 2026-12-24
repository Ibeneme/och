import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import {
  endOtherSessionsFrom,
  hashPassword,
  verifyPassword,
} from "@/src/lib/auth/password";
import {
  ADMIN_COOKIE_NAME,
  getSessionTtlSeconds,
  signAdminToken,
} from "@/src/lib/auth/jwt";

const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters long.")
    .max(128, "Password is too long."),
});

export async function POST(request: Request) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json().catch(() => null);
    const parsed = ChangePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const admin = await AdminUser.findById(session.sub);
    if (!admin || admin.status === "revoked") {
      return NextResponse.json({ error: "Account not found." }, { status: 404 });
    }

    if (admin.passwordHash && admin.passwordSalt) {
      const ok = verifyPassword(
        parsed.data.currentPassword,
        admin.passwordHash,
        admin.passwordSalt
      );
      if (!ok) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 401 }
        );
      }
    }

    const { hash, salt } = hashPassword(parsed.data.newPassword);
    admin.passwordHash = hash;
    admin.passwordSalt = salt;
    admin.sessionsValidFrom = endOtherSessionsFrom();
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
      message: "Password updated. Any other devices have been signed out.",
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
    console.error("[Auth] change-password error:", err);
    return NextResponse.json(
      { error: "Failed to update password." },
      { status: 500 }
    );
  }
}
