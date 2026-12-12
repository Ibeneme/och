import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ILanguage extends Document {
  code: string;
  name: string;
  short: string;
  flag: string;
  htmlLang: string;
  og: string;
  rtl: boolean;
  enabled: boolean;
  isDefault: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const LanguageSchema = new Schema<ILanguage>(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    short: { type: String, required: true, trim: true },
    flag: { type: String, default: "🌐" },
    htmlLang: { type: String, required: true, trim: true },
    og: { type: String, default: "en_US" },
    rtl: { type: Boolean, default: false },
    enabled: { type: Boolean, default: true },
    isDefault: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 10 },
  },
  {
    timestamps: true,
    collection: "languages",
  }
);

export const Language: Model<ILanguage> =
  (mongoose.models.Language as Model<ILanguage>) ||
  mongoose.model<ILanguage>("Language", LanguageSchema);
