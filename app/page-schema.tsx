import type { ComponentType } from "react";
import JsonLd from "./JsonLd";
import { buildServiceJsonLd, buildWebSiteJsonLd } from "./local-business";
import { SITE_NAME, absoluteUrl, getPageCopy, toLocale } from "./seo";
import {
  CITY_BASE_PATH,
  CITY_PAGE_SLUGS,
  cityNameFromSlug,
  cityPagePath,
  countyOfCity,
} from "@/src/constants/serviceArea";
import type { Locale } from "@/src/i18n/config";
import { PAGES, type PageKey } from "@/src/seo/pages";

type LocaleParams = { params: Promise<{ locale: string }> };

const HOME_LABEL: Record<Locale, string> = { en: "Home", es: "Inicio" };

/** Pages under /services/ that explain a benefit or program, not a service we provide. */
const NOT_A_SERVICE = new Set<PageKey>(["aidAndAttendance", "getPaidToCare"]);

/** Registered pages above this one, top first (e.g. /careers for the CNA application). */
function parentKeys(path: string): PageKey[] {
  if (path.startsWith(`${CITY_BASE_PATH}/`)) return ["serviceArea"];
  return (Object.keys(PAGES) as PageKey[])
    .filter((k) => PAGES[k].path !== "/" && path.startsWith(`${PAGES[k].path}/`))
    .sort((a, b) => PAGES[a].path.length - PAGES[b].path.length);
}

const shortTitle = (title: string) => title.replace(` | ${SITE_NAME}`, "");

async function buildPageSchema(key: PageKey, locale: Locale, rawLocale: string) {
  const { path } = PAGES[key];
  // Google reads the site name from the root homepage only.
  if (key === "home") return locale === "en" ? [buildWebSiteJsonLd()] : [];

  const copy = await getPageCopy(key, rawLocale);
  const name = shortTitle(copy.title);
  const trail = await Promise.all(
    parentKeys(path).map(async (k) => ({
      name: shortTitle((await getPageCopy(k, rawLocale)).title),
      item: absoluteUrl(PAGES[k].path, locale),
    })),
  );

  const schema: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: HOME_LABEL[locale], item: absoluteUrl("/", locale) },
        ...trail,
        { name, item: absoluteUrl(path, locale) },
      ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
    },
  ];

  const citySlug = CITY_PAGE_SLUGS.find((slug) => cityPagePath(slug) === path);
  if (citySlug) {
    const city = cityNameFromSlug(citySlug);
    schema.push(
      buildServiceJsonLd({
        name,
        serviceType: locale === "es" ? "Atención médica en el hogar" : "Home health care",
        description: copy.description,
        path,
        locale,
        city: { name: city, county: `${countyOfCity(city).name} County` },
      }),
    );
  } else if (path.startsWith("/services/") && !NOT_A_SERVICE.has(key)) {
    schema.push(
      buildServiceJsonLd({
        name,
        serviceType: name,
        description: copy.description,
        path,
        locale,
      }),
    );
  }
  return schema;
}

/**
 * Adds a page's structured data (breadcrumbs, plus the service it describes):
 *   export default withPageSchema("woundCare", page);
 */
export function withPageSchema(key: PageKey, Page: ComponentType<LocaleParams>) {
  return async function PageWithSchema({ params }: LocaleParams) {
    const { locale } = await params;
    const schema = await buildPageSchema(key, toLocale(locale), locale);
    return (
      <>
        {schema.map((data, i) => (
          <JsonLd key={i} data={data} />
        ))}
        <Page params={params} />
      </>
    );
  };
}
