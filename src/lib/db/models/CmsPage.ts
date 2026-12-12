import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface SectionStyleOverride {
  light?: {
    bg?: string;
    cardBg?: string;
    text?: string;
    mutedText?: string;
    accent?: string;
    accentText?: string;
    border?: string;
  };
  dark?: {
    bg?: string;
    cardBg?: string;
    text?: string;
    mutedText?: string;
    accent?: string;
    accentText?: string;
    border?: string;
  };
}

export interface ICmsSection {
  id: string;
  type: string; // "hero" | "ticker" | "trust" | "pathways" | "services-grid" | "insurance" | "why-us" | "contact" | "locale-bundle" | "rich-text" | "cards" | "faq" | "cta" | "stats" | "split-image" | "list"
  label: string;
  order: number;
  visible: boolean;
  isCustom?: boolean;
  /** Map of language code -> arbitrary structured content object */
  data: Record<string, Record<string, unknown>>;
  styleOverride?: SectionStyleOverride;
}

export type PageCategory =
  | "global"
  | "core"
  | "services"
  | "resources"
  | "locations"
  | "legal"
  | "custom";

export interface ICmsPage extends Document {
  slug: string;
  route: string;
  category: PageCategory;
  title: Record<string, string>;
  seo: Record<string, { title: string; description: string }>;
  status: "published" | "draft";
  sections: ICmsSection[];
  updatedBy?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const CmsSectionSchema = new Schema<ICmsSection>(
  {
    id: { type: String, required: true, trim: true },
    type: { type: String, required: true, default: "rich-text" },
    label: { type: String, required: true, trim: true },
    order: { type: Number, required: true, default: 0 },
    visible: { type: Boolean, default: true },
    isCustom: { type: Boolean, default: false },
    data: { type: Schema.Types.Mixed, default: {} },
    styleOverride: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

const CmsPageSchema = new Schema<ICmsPage>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    route: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["global", "core", "services", "resources", "locations", "legal", "custom"],
      default: "core",
    },
    title: { type: Schema.Types.Mixed, default: {} },
    seo: { type: Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
    sections: { type: [CmsSectionSchema], default: [] },
    updatedBy: { type: String, default: null },
  },
  {
    timestamps: true,
    collection: "cms_pages",
  }
);

export const CmsPage: Model<ICmsPage> =
  (mongoose.models.CmsPage as Model<ICmsPage>) ||
  mongoose.model<ICmsPage>("CmsPage", CmsPageSchema);
