import crypto from "node:crypto";

export function hashPassword(
  password: string,
  salt?: string
): { hash: string; salt: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const pepper = process.env.JWT_SECRET || "och_password_pepper";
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

export function generateTemporaryPassword(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$";
  let out = "OCH-";
  for (let i = 0; i < 10; i++) {
    out += chars[crypto.randomInt(0, chars.length)];
  }
  return out;
}
