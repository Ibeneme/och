import { ENABLED_EXTRA_LOCALES, type ExtraLocale } from "./languages";

export const CONTENT_LOCALES = ["en", "es"] as const;
export type Locale = (typeof CONTENT_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Any language served by the site, including dynamic CMS languages from MongoDB. */
export type SiteLocale = string;

export const LOCALES: readonly string[] = [
  ...CONTENT_LOCALES,
  ...ENABLED_EXTRA_LOCALES,
];

export const LOCALE_CODE_RE = /^[a-z]{2}(?:-[a-z]{2})?$/;

export function contentLocale(locale: SiteLocale): Locale {
  return locale === "es" ? "es" : "en";
}

export const ES_PREFIX = "/es";

export function isLocale(value: unknown): value is SiteLocale {
  return typeof value === "string" && LOCALE_CODE_RE.test(value);
}

export function isBuiltInLocale(value: unknown): value is Locale | ExtraLocale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export const HREFLANG: Record<Locale, string> = { en: "en-US", es: "es-US" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", es: "es_US" };

/** "/en/x" | "/es/x" | "/fr/x" | "/x"  ->  "/x"   ("/es" -> "/") */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2})?)(\/.*)?$/);
  if (!match) return pathname || "/";
  return match[2] || "/";
}

/** Path (no origin) for a given locale. "/" + "es" -> "/es" */
export function localizePath(path: string, locale: SiteLocale): string {
  const clean = stripLocale(path.startsWith("/") ? path : `/${path}`);
  if (locale === "en") return clean;
  const prefix = `/${locale}`;
  return clean === "/" ? prefix : `${prefix}${clean}`;
}

export function localizeHref(href: string, locale: SiteLocale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (href.startsWith("/admin")) return href;
  const idx = href.search(/[?#]/);
  const path = idx === -1 ? href : href.slice(0, idx);
  const suffix = idx === -1 ? "" : href.slice(idx);
  return `${localizePath(path, locale)}${suffix}`;
}

export function switchLocalePath(pathname: string, target: SiteLocale): string {
  return localizePath(stripLocale(pathname), target);
}
