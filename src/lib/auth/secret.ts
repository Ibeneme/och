/**
 * The secret that signs CMS sign-ins. On the live site there is no stand-in:
 * this code is public, so a built-in secret would let anyone sign in.
 */
export function getAuthSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") throw new MissingAuthSecretError();
  return "och_local_development_only";
}

/**
 * Mixed into every stored password. Set PASSWORD_PEPPER to today's JWT_SECRET
 * value before changing JWT_SECRET, or every CMS password stops working.
 */
export function getPasswordPepper(): string {
  return process.env.PASSWORD_PEPPER || getAuthSecret();
}

export class MissingAuthSecretError extends Error {
  constructor() {
    super("JWT_SECRET is not set. Add it to the site's environment variables.");
    this.name = "MissingAuthSecretError";
  }
}
