import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  verifyAdminToken,
  type AdminSessionPayload,
} from "./jwt";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = await verifyAdminToken(token);
  if (!payload) return null;

  try {
    await connectToDatabase();
    const admin = await AdminUser.findById(payload.sub)
      .select("email name role status sessionsValidFrom")
      .lean();
    if (!admin || admin.status === "revoked") {
      return null;
    }
    if (
      admin.sessionsValidFrom &&
      (payload.iat ?? 0) * 1000 < new Date(admin.sessionsValidFrom).getTime()
    ) {
      return null;
    }
    return {
      ...payload,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession(): Promise<
  | { session: AdminSessionPayload; errorResponse: null }
  | { session: null; errorResponse: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized. Please sign in to the Admin CMS." },
        { status: 401 }
      ),
    };
  }
  return { session, errorResponse: null };
}
