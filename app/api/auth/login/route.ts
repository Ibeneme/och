import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { verifyPassword } from "@/src/lib/auth/password";
import {
  ADMIN_COOKIE_NAME,
  getSessionTtlSeconds,
  signAdminToken,
} from "@/src/lib/auth/jwt";

const LoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials." },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const { password } = parsed.data;

    await ensureSeeded();
    await connectToDatabase();

    const admin = await AdminUser.findOne({
      $or: [{ email: normalizedEmail }, { aliases: normalizedEmail }],
    });

    if (!admin) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (admin.status === "revoked") {
      return NextResponse.json(
        {
          error:
            "Access for this administrator account has been revoked. Contact an owner.",
        },
        { status: 403 }
      );
    }

    if (!admin.passwordHash || !admin.passwordSalt) {
      return NextResponse.json(
        {
          error:
            "Password is not set on this account yet. Use Forgot Password to set a new password.",
        },
        { status: 400 }
      );
    }

    const valid = verifyPassword(password, admin.passwordHash, admin.passwordSalt);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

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
      admin: {
        id: String(admin._id),
        email: admin.email,
        name: admin.name,
        role: admin.role,
        status: admin.status,
        lastLoginAt: admin.lastLoginAt,
      },
      sessionExpiresAt: new Date(Date.now() + maxAge * 1000).toISOString(),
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
    console.error("[Auth] login error:", err);
    return NextResponse.json(
      { error: "Sign in failed. Please try again." },
      { status: 500 }
    );
  }
}
