import crypto from "node:crypto";
import { getPasswordPepper } from "./secret";

export function hashPassword(
  password: string,
  salt?: string
): { hash: string; salt: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const pepper = getPasswordPepper();
  const derived = crypto
    .scryptSync(`${password}:${pepper}`, actualSalt, 64)
    .toString("hex");
  return { hash: derived, salt: actualSalt };
}

export function verifyPassword(
  password: string,
  storedHash: string,
  salt: string
): boolean {
  if (!storedHash || !salt) return false;
  const { hash } = hashPassword(password, salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Takes as long as a real check, so response time doesn't show which emails have accounts. */
export function fakePasswordCheck(password: string): void {
  hashPassword(password, "no-such-account");
}

/**
 * Goes in `sessionsValidFrom` when a password changes: signs out every other
 * device. Whole seconds, because sign-in times are stored in whole seconds.
 */
export function endOtherSessionsFrom(): Date {
  return new Date(Math.floor(Date.now() / 1000) * 1000);
}

export function generateTemporaryPassword(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$";
  let out = "OCH-";
  for (let i = 0; i < 10; i++) {
    out += chars[crypto.randomInt(0, chars.length)];
  }
  return out;
}
