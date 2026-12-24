import crypto from "node:crypto";
import { getAuthSecret } from "./secret";

export function generateSixDigitOtp(): string {
  // Cryptographically secure 6-digit code (000000 - 999999, padded)
  const num = crypto.randomInt(0, 1_000_000);
  return String(num).padStart(6, "0");
}

export function hashOtp(otp: string, salt?: string): { hash: string; salt: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const secret = getAuthSecret();
  const derived = crypto
    .scryptSync(`${otp}:${secret}`, actualSalt, 32)
    .toString("hex");
  return { hash: derived, salt: actualSalt };
}

export function verifyOtpHash(otp: string, storedHash: string, salt: string): boolean {
  const { hash } = hashOtp(otp, salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
