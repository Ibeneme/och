import { NextResponse } from "next/server";
import { getAdminSession } from "@/src/lib/auth/session";
import {
  ADMIN_COOKIE_NAME,
  getSessionTtlSeconds,
  signAdminToken,
} from "@/src/lib/auth/jwt";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { authenticated: false, admin: null },
      { status: 200 }
    );
  }

  // Sliding refresh keeps browser cookie alive seamlessly across 2+ year JWT lifetime
  const maxAge = getSessionTtlSeconds();
  const freshToken = await signAdminToken({
    id: session.sub,
    email: session.email,
    name: session.name,
    role: session.role,
  });

  const response = NextResponse.json({
    authenticated: true,
    admin: {
      id: session.sub,
      email: session.email,
      name: session.name,
      role: session.role,
    },
  });

  response.cookies.set(ADMIN_COOKIE_NAME, freshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
    expires: new Date(Date.now() + maxAge * 1000),
  });

  return response;
}
