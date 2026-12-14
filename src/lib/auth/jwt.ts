import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import type { AdminRole } from "@/src/lib/db/models/AdminUser";

export const ADMIN_COOKIE_NAME = "och_admin_session";

/** Over 2 years (760 days = ~2.08 years) default token lifetime. */
export const DEFAULT_SESSION_TTL_DAYS = 760;

export interface AdminSessionPayload extends JWTPayload {
  sub: string;
  email: string;
  name: string;
  role: AdminRole;
}

function getSecretKey(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "och_cms_fallback_dev_secret_please_set_JWT_SECRET_in_env";
  return new TextEncoder().encode(secret);
}

export function getSessionTtlSeconds(): number {
  const days = Number(process.env.SESSION_TTL_DAYS || DEFAULT_SESSION_TTL_DAYS);
  const validDays =
    Number.isFinite(days) && days >= 731 ? days : DEFAULT_SESSION_TTL_DAYS;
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
    });
    if (!payload.sub || typeof payload.email !== "string") return null;
    return payload as AdminSessionPayload;
  } catch {
    return null;
  }
}
