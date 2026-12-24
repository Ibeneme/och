import { cache } from "react";
import { unstable_cache } from "next/cache";
import { ensureSeeded } from "@/src/lib/db/seed";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  ThemeConfig,
} from "@/src/lib/db/models/ThemeConfig";
import { currentLightPalette } from "./themeDefaults";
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
  /** Editor's sign-in email: admin screens only, never in data sent to visitors. */
  updatedBy?: string | null;
  updatedAt?: string | null;
}

export interface SiteBootstrapDTO {
  theme: ThemeConfigDTO;
  languages: LanguageDTO[];
  pages: Record<string, CmsPageDTO>;
}

async function loadThemeConfig(): Promise<ThemeConfigDTO> {
  await ensureSeeded();
  await connectToDatabase();
  const doc = await ThemeConfig.findOne({ key: "default" }).lean();
  if (!doc) return DEFAULT_THEME_CONFIG;
  return {
    light: currentLightPalette(mergePalette(doc.light, DEFAULT_LIGHT_PALETTE)),
    dark: mergePalette(doc.dark, DEFAULT_DARK_PALETTE),
    pageOverrides: Array.isArray(doc.pageOverrides) ? doc.pageOverrides : [],
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

async function loadLanguages(onlyEnabled: boolean): Promise<LanguageDTO[]> {
  await ensureSeeded();
  await connectToDatabase();
  const query = onlyEnabled ? { enabled: true } : {};
  const docs = await Language.find(query).sort({ sortOrder: 1, code: 1 }).lean();
  if (!docs.length) return fallbackLanguages(onlyEnabled);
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
}

async function loadPublishedPagesMap(): Promise<Record<string, CmsPageDTO>> {
  await ensureSeeded();
  await connectToDatabase();
  const docs = await CmsPage.find({ status: "published" }).lean();
  if (!docs.length) return fallbackPagesMap();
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
      updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
    };
  }
  return map;
}

/** Straight from the database (admin screens need the latest values). */
export async function getThemeConfigFromDb(): Promise<ThemeConfigDTO> {
  try {
    return await loadThemeConfig();
  } catch (err) {
    console.error("[CMS] Failed to load theme config from MongoDB, using defaults:", err);
    return DEFAULT_THEME_CONFIG;
  }
}

/** Straight from the database (admin screens need the latest values). */
export async function getLanguagesFromDb(onlyEnabled = true): Promise<LanguageDTO[]> {
  try {
    return await loadLanguages(onlyEnabled);
  } catch (err) {
    console.error("[CMS] Failed to load languages from MongoDB, using defaults:", err);
    return fallbackLanguages(onlyEnabled);
  }
}

/**
 * Saved copy of everything the public pages need, shared by all visitors, so a
 * page view does not reload the whole site from the database.
 *  - Every CMS save calls revalidatePath("/", "layout"), which clears the copy.
 *  - After an hour it is refreshed in the background while visitors keep
 *    getting the current copy.
 *  - A database error is thrown, not returned, so backup text is never saved.
 * Everything in it is sent to every visitor, so keep editors' emails out of it.
 * Change the key when SiteBootstrapDTO or the theme conversion changes: the saved
 * copy outlives a deployment.
 */
const loadCachedSiteBootstrap = unstable_cache(
  async (): Promise<SiteBootstrapDTO> => {
    const [theme, languages, pages] = await Promise.all([
      loadThemeConfig(),
      loadLanguages(true),
      loadPublishedPagesMap(),
    ]);
    return { theme, languages, pages };
  },
  ["site-bootstrap-v3"],
  { tags: ["site-content"], revalidate: 3600 },
);

// cache(): the layout and the page metadata both need this, so read it once per request.
export const getSiteBootstrapData = cache(async (): Promise<SiteBootstrapDTO> => {
  try {
    return await loadCachedSiteBootstrap();
  } catch (err) {
    console.error("[CMS] Failed to load site content from MongoDB, using defaults:", err);
    return {
      theme: DEFAULT_THEME_CONFIG,
      languages: fallbackLanguages(true),
      pages: fallbackPagesMap(),
    };
  }
});

export async function getPublishedPagesMap(): Promise<Record<string, CmsPageDTO>> {
  return (await getSiteBootstrapData()).pages;
}

function fallbackLanguages(onlyEnabled: boolean): LanguageDTO[] {
  return onlyEnabled ? DEFAULT_LANGUAGES.filter((l) => l.enabled) : DEFAULT_LANGUAGES;
}

function fallbackPagesMap(): Record<string, CmsPageDTO> {
  const map: Record<string, CmsPageDTO> = {};
  for (const bp of buildSeedPages()) {
    map[bp.slug] = {
      ...bp,
      updatedAt: null,
    };
  }
  return map;
}
