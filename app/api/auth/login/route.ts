import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { fakePasswordCheck, verifyPassword } from "@/src/lib/auth/password";
import { MissingAuthSecretError } from "@/src/lib/auth/secret";
import { claimLoginAttempt, clearLoginAttempts } from "@/src/lib/auth/limits";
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

    // Same answer for a wrong email, a removed account and a wrong password,
    // so the form doesn't show which emails have accounts.
    if (
      !admin ||
      admin.status === "revoked" ||
      !admin.passwordHash ||
      !admin.passwordSalt
    ) {
      fakePasswordCheck(password);
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (!(await claimLoginAttempt(admin._id))) {
      return NextResponse.json(
        {
          error:
            "Too many tries. Wait 15 minutes, or use Forgot password to set a new one.",
        },
        { status: 429 }
      );
    }

    const valid = verifyPassword(password, admin.passwordHash, admin.passwordSalt);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await clearLoginAttempts(admin._id);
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
    if (err instanceof MissingAuthSecretError) {
      return NextResponse.json(
        {
          error:
            "Sign-in is off because the site's JWT_SECRET setting is missing. Add it in the hosting settings.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "Sign in failed. Please try again." },
      { status: 500 }
    );
  }
}
