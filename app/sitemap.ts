import type { MetadataRoute } from "next";
import { CONTENT_LOCALES as LOCALES } from "@/src/i18n/config";
import { PAGES } from "@/src/seo/pages";
import { LEGAL_LAST_UPDATED } from "@/src/constants/legalDates";
import { taglinesPendingCount } from "@/src/content/taglines";
import { a11yPendingCount } from "@/src/content/accessibility";
import { getPublishedPagesMap } from "@/src/lib/cms/serverData";
import { absoluteUrl, languageAlternates, SITE_URL } from "./seo";

export const revalidate = 3600;

// Legal pages 404 in production until finished, so keep them out of the sitemap too.
const gatedReady: Record<string, boolean> = {
  nondiscrimination:
    !!LEGAL_LAST_UPDATED.nondiscrimination && taglinesPendingCount() === 0,
  accessibility: !!LEGAL_LAST_UPDATED.accessibility && a11yPendingCount() === 0,
};

/**
 * One entry per language per page (/x and /es/x), each carrying hreflang
 * alternates so Google links the two versions together.
 *
 * lastmod is the date the page was last saved in the CMS. Pages without one
 * leave it out: Google stops trusting lastmod when every deploy changes it.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const savedOn = new Map(
    Object.values(await getPublishedPagesMap()).map((p) => [p.route, p.updatedAt]),
  );
  const entries: MetadataRoute.Sitemap = [];

  for (const page of Object.values(PAGES)) {
    const p = page as import("@/src/seo/pages").PageSeo;
    if (p.noindex || p.canonicalPath) continue;
    if (p.gated && !gatedReady[p.gated]) continue;

    const lastModified = savedOn.get(p.path) ?? undefined;
    const alt = languageAlternates(p.path);
    const languages = Object.fromEntries(
      Object.entries(alt).map(([lang, path]) => [
        lang,
        path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      ]),
    );

    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(p.path, locale),
        lastModified,
        changeFrequency: "monthly",
        priority: p.priority,
        alternates: { languages },
      });
    }
  }
  return entries;
}
