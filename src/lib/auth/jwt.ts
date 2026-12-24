import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import type { AdminRole } from "@/src/lib/db/models/AdminUser";
import { getAuthSecret } from "./secret";

export const ADMIN_COOKIE_NAME = "och_admin_session";

/** Longest a sign-in lasts. SESSION_TTL_DAYS can make it shorter, not longer. */
export const MAX_SESSION_TTL_DAYS = 30;

export interface AdminSessionPayload extends JWTPayload {
  sub: string;
  email: string;
  name: string;
  role: AdminRole;
}

function getSecretKey(): Uint8Array {
  return new TextEncoder().encode(getAuthSecret());
}

export function getSessionTtlSeconds(): number {
  const days = Number(process.env.SESSION_TTL_DAYS || MAX_SESSION_TTL_DAYS);
  const validDays =
    Number.isFinite(days) && days >= 1
      ? Math.min(days, MAX_SESSION_TTL_DAYS)
      : MAX_SESSION_TTL_DAYS;
  return validDays * 24 * 60 * 60;
}

export async function signAdminToken(payload: {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}): Promise<string> {
  const ttl = getSessionTtlSeconds();
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.id)
    .setIssuedAt()
    .setExpirationTime(`${ttl}s`)
    .sign(getSecretKey());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
      // Also ends sign-ins handed out earlier with a two-year lifetime.
      maxTokenAge: getSessionTtlSeconds(),
    });
    if (!payload.sub || typeof payload.email !== "string") return null;
    return payload as AdminSessionPayload;
  } catch {
    return null;
  }
}
