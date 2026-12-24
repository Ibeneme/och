import mongoose, { Schema, type Document, type Model } from "mongoose";

export type AdminRole = "super_admin" | "admin" | "editor";
export type AdminStatus = "active" | "invited" | "revoked";

export interface IAdminUser extends Document {
  email: string;
  aliases: string[];
  name: string;
  role: AdminRole;
  status: AdminStatus;
  passwordHash?: string | null;
  passwordSalt?: string | null;
  resetCodeHash?: string | null;
  resetCodeSalt?: string | null;
  resetCodeExpiresAt?: Date | null;
  resetCodeAttempts: number;
  loginAttempts: number;
  loginLockedUntil?: Date | null;
  codeRequests: number;
  codeWindowStart?: Date | null;
  /** Sign-ins from before this time no longer work. Set when the password changes. */
  sessionsValidFrom?: Date | null;
  lastLoginAt?: Date | null;
  invitedBy?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<IAdminUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    aliases: {
      type: [String],
      default: [],
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["super_admin", "admin", "editor"],
      default: "super_admin",
    },
    status: {
      type: String,
      enum: ["active", "invited", "revoked"],
      default: "active",
    },
    passwordHash: { type: String, default: null },
    passwordSalt: { type: String, default: null },
    resetCodeHash: { type: String, default: null },
    resetCodeSalt: { type: String, default: null },
    resetCodeExpiresAt: { type: Date, default: null },
    resetCodeAttempts: { type: Number, default: 0 },
    loginAttempts: { type: Number, default: 0 },
    loginLockedUntil: { type: Date, default: null },
    codeRequests: { type: Number, default: 0 },
    codeWindowStart: { type: Date, default: null },
    sessionsValidFrom: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null },
    invitedBy: { type: String, default: null },
  },
  {
    timestamps: true,
    collection: "admins",
  }
);

export const AdminUser: Model<IAdminUser> =
  (mongoose.models.AdminUser as Model<IAdminUser>) ||
  mongoose.model<IAdminUser>("AdminUser", AdminUserSchema);
