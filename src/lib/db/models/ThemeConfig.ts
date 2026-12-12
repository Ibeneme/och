import mongoose, { Schema, type Document, type Model } from "mongoose";
import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  type PageThemeOverride,
  type ThemePalette,
} from "@/src/lib/cms/themeDefaults";

export {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  type PageThemeOverride,
  type ThemePalette,
};

export interface IThemeConfig extends Document {
  key: string;
  light: ThemePalette;
  dark: ThemePalette;
  pageOverrides: PageThemeOverride[];
  updatedBy?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const PaletteSchema = new Schema<ThemePalette>(
  {
    bgPrimary: { type: String, required: true },
    bgSecondary: { type: String, required: true },
    bgTertiary: { type: String, required: true },
    textPrimary: { type: String, required: true },
    textSecondary: { type: String, required: true },
    accentBg: { type: String, required: true },
    accentText: { type: String, required: true },
    brandPrimary: { type: String, required: true },
    brandText: { type: String, required: true },
    borderColor: { type: String, required: true },
  },
  { _id: false }
);

const PageOverrideSchema = new Schema<PageThemeOverride>(
  {
    scope: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    light: { type: Schema.Types.Mixed, default: {} },
    dark: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

const ThemeConfigSchema = new Schema<IThemeConfig>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    light: { type: PaletteSchema, required: true },
    dark: { type: PaletteSchema, required: true },
    pageOverrides: { type: [PageOverrideSchema], default: [] },
    updatedBy: { type: String, default: null },
  },
  {
    timestamps: true,
    collection: "theme_configs",
  }
);

export const ThemeConfig: Model<IThemeConfig> =
  (mongoose.models.ThemeConfig as Model<IThemeConfig>) ||
  mongoose.model<IThemeConfig>("ThemeConfig", ThemeConfigSchema);
