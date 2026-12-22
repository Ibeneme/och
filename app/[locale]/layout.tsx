import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "../globals.css";
import { LanguageProvider } from "@/src/context/LanguageContext";
import { CmsProvider } from "@/src/context/CmsContext";
import LiveInlineEditor from "@/src/components/cms/LiveInlineEditor";
import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/Navbar";
import { notFound } from "next/navigation";
import JsonLd from "../JsonLd";
import { THEME_INIT_SCRIPT } from "@/src/components/ThemeToggle";
import { buildLocalBusinessJsonLd } from "../local-business";
import {
  OG_IMAGE,
  OG_IMAGE_SIZE,
  OG_TAGLINE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "../seo";
import { OG_LOCALE, contentLocale, isLocale } from "@/src/i18n/config";
import { getMessages } from "@/src/i18n/messages";
import { getSiteBootstrapData } from "@/src/lib/cms/serverData";
import {
  buildSectionOverridesCss,
  buildThemeCss,
} from "@/src/lib/cms/themeCss";

export const dynamic = "force-dynamic";

const parkinsans = localFont({
  src: [
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-parkinsans",
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { locale: siteLocale } = await params;
  if (!isLocale(siteLocale)) return {};
  const extra = getMessages(siteLocale);
  const locale = contentLocale(siteLocale);
  const other = locale === "es" ? "en" : "es";

  const bootstrap = await getSiteBootstrapData();
  const langMeta = bootstrap.languages.find((l) => l.code === siteLocale);
  const identity = bootstrap.pages["global-site"]?.sections?.[0]?.data;
  const locIdentity = (identity?.[siteLocale] || identity?.en || {}) as Record<
    string,
    string
  >;
  const siteName = locIdentity.name || SITE_NAME;
  const tagline = locIdentity.tagline || extra?.siteTagline || SITE_TAGLINE[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${siteName} | ${tagline}`,
      template: `%s | ${siteName}`,
    },
    description: extra?.siteDescription ?? SITE_DESCRIPTION[locale],
    applicationName: siteName,
    keywords: SITE_KEYWORDS[locale],
    icons: {
      icon: [{ url: "/och.png", type: "image/png" }],
      shortcut: "/och.png",
      apple: "/och.png",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: siteName,
      description: OG_TAGLINE[locale],
      siteName,
      images: [
        {
          url: OG_IMAGE,
          ...OG_IMAGE_SIZE,
          alt: `${siteName} ${locale === "es" ? "vista previa" : "preview"}`,
        },
      ],
      locale: langMeta?.og || OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[other]],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description: OG_TAGLINE[locale],
      images: [OG_IMAGE],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const bootstrap = await getSiteBootstrapData();
  const activeLang = bootstrap.languages.find((l) => l.code === locale);
  if (!activeLang) notFound();

  const identityData = bootstrap.pages["global-site"]?.sections?.[0]?.data;
  const skipLabel =
    ((identityData?.[locale] as Record<string, string> | undefined)
      ?.skipToContent) ||
    getMessages(locale)?.skipToContent ||
    (locale === "es"
      ? "Saltar al contenido principal"
      : "Skip to main content");

  // Build live CSS custom properties from MongoDB ThemeConfig + per-section overrides
  const sectionOverrides: Array<{
    key: string;
    styleOverride?: import("@/src/lib/db/models/CmsPage").SectionStyleOverride;
  }> = [];
  for (const page of Object.values(bootstrap.pages)) {
    for (const sec of page.sections || []) {
      if (sec.styleOverride && Object.keys(sec.styleOverride).length > 0) {
        sectionOverrides.push({
          key: `${page.slug}.${sec.id}`,
          styleOverride: sec.styleOverride,
        });
      }
    }
  }

  const dynamicThemeCss = [
    buildThemeCss(bootstrap.theme),
    buildSectionOverridesCss(sectionOverrides),
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <html
      lang={activeLang.htmlLang || locale}
      dir={activeLang.rtl ? "rtl" : "ltr"}
      className={`${parkinsans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <style
          id="och-dynamic-theme"
          dangerouslySetInnerHTML={{ __html: dynamicThemeCss }}
        />
      </head>
      <body className="och-site min-h-full flex flex-col font-sans overflow-x-hidden">
        <JsonLd data={buildLocalBusinessJsonLd(contentLocale(locale))} />
        <LanguageProvider locale={locale} languages={bootstrap.languages}>
          <CmsProvider initialData={bootstrap}>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#07162C] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#E4B95A]"
            >
              {skipLabel}
            </a>
            <Navbar />
            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 w-full overflow-x-hidden focus:outline-none"
            >
              {children}
            </main>
            <Footer />
            <LiveInlineEditor />
          </CmsProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
