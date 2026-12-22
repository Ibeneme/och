import { cache } from "react";
import { ensureSeeded } from "@/src/lib/db/seed";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  ThemeConfig,
} from "@/src/lib/db/models/ThemeConfig";
import { Language } from "@/src/lib/db/models/Language";
import { CmsPage, type ICmsSection, type PageCategory } from "@/src/lib/db/models/CmsPage";
import { buildSeedPages, DEFAULT_LANGUAGES } from "./seedData";
import {
  DEFAULT_THEME_CONFIG,
  mergePalette,
  type ThemeConfigDTO,
} from "./themeCss";

export interface LanguageDTO {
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
}

export interface CmsPageDTO {
  slug: string;
  route: string;
  category: PageCategory;
  title: Record<string, string>;
  seo: Record<string, { title: string; description: string }>;
  status: "published" | "draft";
  sections: ICmsSection[];
  updatedBy?: string | null;
  updatedAt?: string | null;
}

export interface SiteBootstrapDTO {
  theme: ThemeConfigDTO;
  languages: LanguageDTO[];
  pages: Record<string, CmsPageDTO>;
}

export async function getThemeConfigFromDb(): Promise<ThemeConfigDTO> {
  try {
    await ensureSeeded();
    await connectToDatabase();
    const doc = await ThemeConfig.findOne({ key: "default" }).lean();
    if (!doc) return DEFAULT_THEME_CONFIG;
    return {
      light: mergePalette(doc.light, DEFAULT_LIGHT_PALETTE),
      dark: mergePalette(doc.dark, DEFAULT_DARK_PALETTE),
      pageOverrides: Array.isArray(doc.pageOverrides) ? doc.pageOverrides : [],
      updatedBy: doc.updatedBy ?? null,
      updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
    };
  } catch (err) {
    console.error("[CMS] Failed to load theme config from MongoDB, using defaults:", err);
    return DEFAULT_THEME_CONFIG;
  }
}

export async function getLanguagesFromDb(onlyEnabled = true): Promise<LanguageDTO[]> {
  try {
    await ensureSeeded();
    await connectToDatabase();
    const query = onlyEnabled ? { enabled: true } : {};
    const docs = await Language.find(query)
      .sort({ sortOrder: 1, code: 1 })
      .lean();
    if (!docs.length) {
      return onlyEnabled
        ? DEFAULT_LANGUAGES.filter((l) => l.enabled)
        : DEFAULT_LANGUAGES;
    }
    return docs.map((d) => ({
      code: d.code,
      name: d.name,
      short: d.short,
      flag: d.flag,
      htmlLang: d.htmlLang,
      og: d.og,
      rtl: Boolean(d.rtl),
      enabled: Boolean(d.enabled),
      isDefault: Boolean(d.isDefault),
      sortOrder: d.sortOrder ?? 10,
    }));
  } catch (err) {
    console.error("[CMS] Failed to load languages from MongoDB, using defaults:", err);
    return onlyEnabled
      ? DEFAULT_LANGUAGES.filter((l) => l.enabled)
      : DEFAULT_LANGUAGES;
  }
}

// cache(): the layout and the page metadata both need this, so load it once per request.
export const getPublishedPagesMapFromDb = cache(async (): Promise<Record<string, CmsPageDTO>> => {
  try {
    await ensureSeeded();
    await connectToDatabase();
    const docs = await CmsPage.find({ status: "published" }).lean();
    if (!docs.length) {
      return fallbackPagesMap();
    }
    const map: Record<string, CmsPageDTO> = {};
    for (const doc of docs) {
      map[doc.slug] = {
        slug: doc.slug,
        route: doc.route,
        category: doc.category,
        title: (doc.title as Record<string, string>) || {},
        seo: (doc.seo as Record<string, { title: string; description: string }>) || {},
        status: doc.status,
        sections: (doc.sections || [])
          .slice()
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
        updatedBy: doc.updatedBy ?? null,
        updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
      };
    }
    return map;
  } catch (err) {
    console.error("[CMS] Failed to load CMS pages from MongoDB, using defaults:", err);
    return fallbackPagesMap();
  }
});

export const getSiteBootstrapData = cache(async (): Promise<SiteBootstrapDTO> => {
  const [theme, languages, pages] = await Promise.all([
    getThemeConfigFromDb(),
    getLanguagesFromDb(true),
    getPublishedPagesMapFromDb(),
  ]);
  return { theme, languages, pages };
});

function fallbackPagesMap(): Record<string, CmsPageDTO> {
  const map: Record<string, CmsPageDTO> = {};
  for (const bp of buildSeedPages()) {
    map[bp.slug] = {
      ...bp,
      updatedBy: null,
      updatedAt: null,
    };
  }
  return map;
}
