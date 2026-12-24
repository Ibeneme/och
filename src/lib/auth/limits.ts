import type { Types } from "mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";

/**
 * Limits on guessing. Each check counts the try in the database first, in one
 * step, so sending many guesses at once doesn't get around the limit.
 */
const MAX_LOGIN_ATTEMPTS = 8;
const LOGIN_LOCK_MS = 15 * 60 * 1000;

const MAX_CODE_REQUESTS = 5;
const CODE_REQUEST_WINDOW_MS = 60 * 60 * 1000;

const MAX_RESET_ATTEMPTS = 5;

/** False when the account is locked after too many wrong passwords in a row. */
export async function claimLoginAttempt(id: Types.ObjectId | string): Promise<boolean> {
  const claimed = await AdminUser.findOneAndUpdate(
    {
      _id: id,
      $or: [
        { loginLockedUntil: null },
        { loginLockedUntil: { $lte: new Date() } },
      ],
    },
    { $inc: { loginAttempts: 1 } },
    { returnDocument: "after" }
  );
  if (!claimed) return false;
  if (claimed.loginAttempts <= MAX_LOGIN_ATTEMPTS) return true;

  await AdminUser.updateOne(
    { _id: id },
    {
      $set: {
        loginAttempts: 0,
        loginLockedUntil: new Date(Date.now() + LOGIN_LOCK_MS),
      },
    }
  );
  return false;
}

export async function clearLoginAttempts(id: Types.ObjectId | string): Promise<void> {
  await AdminUser.updateOne(
    { _id: id },
    { $set: { loginAttempts: 0, loginLockedUntil: null } }
  );
}

/** False when this account has already been sent the most codes allowed in an hour. */
export async function claimCodeRequest(id: Types.ObjectId | string): Promise<boolean> {
  const windowStart = new Date(Date.now() - CODE_REQUEST_WINDOW_MS);
  const counted = await AdminUser.findOneAndUpdate(
    {
      _id: id,
      codeWindowStart: { $gt: windowStart },
      codeRequests: { $lt: MAX_CODE_REQUESTS },
    },
    { $inc: { codeRequests: 1 } }
  );
  if (counted) return true;

  const started = await AdminUser.findOneAndUpdate(
    {
      _id: id,
      $or: [
        { codeWindowStart: null },
        { codeWindowStart: { $lte: windowStart } },
      ],
    },
    { $set: { codeWindowStart: new Date(), codeRequests: 1 } }
  );
  return Boolean(started);
}

/** False when the current reset code has been guessed at too many times. */
export async function claimResetAttempt(id: Types.ObjectId | string): Promise<boolean> {
  const claimed = await AdminUser.findOneAndUpdate(
    { _id: id, resetCodeAttempts: { $lt: MAX_RESET_ATTEMPTS } },
    { $inc: { resetCodeAttempts: 1 } }
  );
  return Boolean(claimed);
}
