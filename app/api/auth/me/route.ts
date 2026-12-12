import { NextResponse } from "next/server";
import { getAdminSession } from "@/src/lib/auth/session";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, admin: null }, { status: 200 });
  }
  return NextResponse.json({
    authenticated: true,
    admin: {
      id: session.sub,
      email: session.email,
      name: session.name,
      role: session.role,
    },
  });
}
