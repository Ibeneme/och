import type { Metadata } from "next";
import {
  HREFLANG,
  OG_LOCALE,
  isLocale,
  contentLocale,
  localizePath,
  type Locale,
  DEFAULT_LOCALE,
} from "@/src/i18n/config";
import { getPublishedPagesMap } from "@/src/lib/cms/serverData";
import { PAGES, type PageKey, type PageSeo } from "@/src/seo/pages";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.onecommunityhomehealth.com"
).replace(/\/$/, "");
export const SITE_NAME = "One Community Home Health";
/** 1200x630, the shape link previews use (a square logo gets cropped). */
export const OG_IMAGE = "/och-share.png";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export const SITE_TAGLINE: Record<Locale, string> = {
  en: "Skilled Nursing & In-Home Care",
  es: "Enfermería Especializada y Cuidado en el Hogar",
};

export const SITE_DESCRIPTION: Record<Locale, string> = {
  en: "One Community Home Health delivers skilled nursing, physical therapy, and daily assistance right in the comfort of home.",
  es: "One Community Home Health ofrece enfermería especializada, fisioterapia y asistencia diaria en la comodidad de su hogar.",
};

export const OG_TAGLINE: Record<Locale, string> = {
  en: "Compassionate Skilled Nursing & In-Home Care",
  es: "Enfermería Especializada y Cuidado en el Hogar con Compasión",
};

export const SITE_KEYWORDS: Record<Locale, string[]> = {
  en: [
    "home health care",
    "skilled nursing at home",
    "in-home care",
    "physical therapy at home",
    "occupational therapy",
    "speech therapy",
    "home health aide",
    "One Community Home Health",
  ],
  es: [
    "atención médica a domicilio",
    "enfermería especializada en casa",
    "cuidado en el hogar",
    "fisioterapia en casa",
    "terapia ocupacional",
    "terapia del habla",
    "asistente de salud en el hogar",
    "One Community Home Health",
  ],
};

/** Parses the `[locale]` route param; falls back to English. */
export function toLocale(value: unknown): Locale {
  return isLocale(value) ? contentLocale(value) : DEFAULT_LOCALE;
}

/** Absolute URL for a given English-path + locale. */
export function absoluteUrl(path: string, locale: Locale): string {
  const p = localizePath(path, locale);
  return p === "/" ? SITE_URL : `${SITE_URL}${p}`;
}

/** hreflang map for <link rel="alternate">, incl. x-default (= English). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    [HREFLANG.en]: localizePath(path, "en"),
    [HREFLANG.es]: localizePath(path, "es"),
    "x-default": localizePath(path, "en"),
  };
}

type BuildMetadataOptions = {
  locale: Locale;
  title: string;
  description: string;
  /** English path without prefix, e.g. "/services/wound-care". */
  path: string;
  /** Skip the " | One Community Home Health" suffix. */
  absolute?: boolean;
  /** Canonical points to another page (duplicate content). */
  canonicalPath?: string;
  noindex?: boolean;
};

export function buildMetadata({
  locale,
  title,
  description,
  path,
  absolute = false,
  canonicalPath,
  noindex = false,
}: BuildMetadataOptions): Metadata {
  const fullTitle = absolute ? title : `${title} | ${SITE_NAME}`;
  const canonical = localizePath(canonicalPath ?? path, locale);
  const otherLocale: Locale = locale === "es" ? "en" : "es";

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      // A page that canonicalizes elsewhere must not advertise language alternates.
      ...(canonicalPath ? {} : { languages: languageAlternates(path) }),
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      images: [
        {
          url: OG_IMAGE,
          ...OG_IMAGE_SIZE,
          alt: `${SITE_NAME} ${locale === "es" ? "vista previa" : "preview"}`,
        },
      ],
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[otherLocale]],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

type LocaleParams = { params: Promise<{ locale: string }> };

/** Title and description for a registered page: CMS wording first, then `src/seo/pages.ts`. */
export async function getPageCopy(
  key: PageKey,
  locale: string,
): Promise<{ title: string; description: string }> {
  const baseLocale = toLocale(locale);
  const page: PageSeo = PAGES[key];
  const cmsPages = await getPublishedPagesMap();
  const cmsPage = Object.values(cmsPages).find((p) => p.route === page.path);
  const cmsSeo = cmsPage?.seo?.[locale] || cmsPage?.seo?.[baseLocale] || cmsPage?.seo?.en;
  return {
    title: cmsSeo?.title || page[baseLocale].title,
    description: cmsSeo?.description || page[baseLocale].description,
  };
}

/**
 * One-liner for every page:
 *   export const generateMetadata = pageMetadata("contact");
 */
export function pageMetadata(key: PageKey) {
  return async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    const page: PageSeo = PAGES[key];
    return buildMetadata({
      locale: toLocale(locale),
      ...(await getPageCopy(key, locale)),
      path: page.path,
      absolute: key === "home" || page.absoluteTitle === true,
      canonicalPath: page.canonicalPath,
      noindex: page.noindex,
    });
  };
}
