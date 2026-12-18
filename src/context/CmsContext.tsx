"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CmsPageDTO,
  LanguageDTO,
  SiteBootstrapDTO,
} from "@/src/lib/cms/serverData";
import {
  buildSectionOverridesCss,
  buildThemeCss,
  type ThemeConfigDTO,
} from "@/src/lib/cms/themeCss";
import type { ICmsSection, SectionStyleOverride } from "@/src/lib/db/models/CmsPage";
import { useLanguage } from "./LanguageContext";
import { siteConfig } from "@/src/constants/siteConfig";

interface CmsContextValue {
  theme: ThemeConfigDTO;
  languages: LanguageDTO[];
  pages: Record<string, CmsPageDTO>;
  getPage: (slug: string) => CmsPageDTO | undefined;
  getSectionRaw: (pageSlug: string, sectionId: string) => ICmsSection | undefined;
  isSectionVisible: (pageSlug: string, sectionId: string) => boolean;
  getCustomSections: (pageSlug: string) => ICmsSection[];
  updatePageLocal: (slug: string, updated: CmsPageDTO) => void;
  updateThemeLocal: (nextTheme: ThemeConfigDTO) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function applyLiveStyleTag(
  theme: ThemeConfigDTO,
  pages: Record<string, CmsPageDTO>
) {
  if (typeof document === "undefined") return;
  const sectionOverrides: Array<{
    key: string;
    styleOverride?: SectionStyleOverride;
  }> = [];
  for (const page of Object.values(pages)) {
    for (const sec of page.sections || []) {
      if (sec.styleOverride && Object.keys(sec.styleOverride).length > 0) {
        sectionOverrides.push({
          key: `${page.slug}.${sec.id}`,
          styleOverride: sec.styleOverride,
        });
      }
    }
  }
  const css = [
    buildThemeCss(theme),
    buildSectionOverridesCss(sectionOverrides),
  ]
    .filter(Boolean)
    .join("\n\n");

  let tag = document.getElementById("och-dynamic-theme") as HTMLStyleElement | null;
  if (!tag) {
    tag = document.createElement("style");
    tag.id = "och-dynamic-theme";
    document.head.appendChild(tag);
  }
  tag.textContent = css;
}

export function CmsProvider({
  initialData,
  children,
}: {
  initialData: SiteBootstrapDTO;
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeConfigDTO>(initialData.theme);
  const [pages, setPages] = useState<Record<string, CmsPageDTO>>(
    initialData.pages || {}
  );

  // Sync if server re-renders with fresh data
  useEffect(() => {
    setTheme(initialData.theme);
    setPages(initialData.pages || {});
  }, [initialData]);

  // Apply live CSS whenever theme or section style overrides change
  useEffect(() => {
    applyLiveStyleTag(theme, pages);
  }, [theme, pages]);

  // Listen for real-time preview messages from Admin CMS split-screen editor
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;

      if (msg.type === "OCH_CMS_PREVIEW_PAGE" && msg.page?.slug) {
        setPages((prev) => ({
          ...prev,
          [msg.page.slug]: msg.page as CmsPageDTO,
        }));
      } else if (msg.type === "OCH_CMS_PREVIEW_THEME" && msg.theme) {
        setTheme(msg.theme as ThemeConfigDTO);
      } else if (msg.type === "OCH_CMS_SET_COLOR_MODE" && (msg.mode === "light" || msg.mode === "dark")) {
        document.documentElement.classList.toggle("dark", msg.mode === "dark");
      }
    };

    window.addEventListener("message", onMessage);
    // Notify parent editor that the preview iframe is ready to receive live updates
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: "OCH_CMS_PREVIEW_READY" }, window.location.origin);
      } catch {}
    }
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const updatePageLocal = useCallback((slug: string, updated: CmsPageDTO) => {
    setPages((prev) => ({ ...prev, [slug]: updated }));
  }, []);

  const updateThemeLocal = useCallback((nextTheme: ThemeConfigDTO) => {
    setTheme(nextTheme);
  }, []);

  const value = useMemo<CmsContextValue>(() => {
    return {
      theme,
      languages: initialData.languages,
      pages,
      getPage: (slug: string) => pages[slug],
      getSectionRaw: (pageSlug: string, sectionId: string) =>
        pages[pageSlug]?.sections?.find((s) => s.id === sectionId),
      isSectionVisible: (pageSlug: string, sectionId: string) => {
        const sec = pages[pageSlug]?.sections?.find((s) => s.id === sectionId);
        return sec ? sec.visible !== false : true;
      },
      getCustomSections: (pageSlug: string) =>
        (pages[pageSlug]?.sections || [])
          .filter((s) => s.isCustom && s.visible !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
      updatePageLocal,
      updateThemeLocal,
    };
  }, [theme, initialData.languages, pages, updatePageLocal, updateThemeLocal]);

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used inside a CmsProvider");
  }
  return ctx;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

/**
 * Deeply merges a localized CMS record over English fallback and code fallback.
 */
export function deepMergeLocalized<T>(
  base: T,
  enOverride?: Record<string, unknown>,
  localeOverride?: Record<string, unknown>
): T {
  const mergeTwo = (target: unknown, source: unknown): unknown => {
    if (source === undefined || source === null) return target;
    if (typeof source === "string") {
      return source.trim().length > 0 ? source : target;
    }
    if (Array.isArray(source)) {
      return source.length > 0 ? source : target;
    }
    if (isPlainObject(source) && isPlainObject(target)) {
      const out: Record<string, unknown> = { ...target };
      for (const key of Object.keys(source)) {
        out[key] = mergeTwo(target[key], source[key]);
      }
      return out;
    }
    return source;
  };

  let result: unknown = base;
  if (enOverride) {
    result = mergeTwo(result, enOverride);
  }
  if (localeOverride) {
    result = mergeTwo(result, localeOverride);
  }
  return result as T;
}

export function useCmsSection<T extends Record<string, unknown>>(
  pageSlug: string,
  sectionId: string,
  fallbackByLocale: { en: T; es?: T } | T
): {
  data: T;
  visible: boolean;
  sectionKey: string;
} {
  const { locale, language } = useLanguage();
  const cms = useContext(CmsContext);

  const fallbackBase: T = useMemo(() => {
    if (
      isPlainObject(fallbackByLocale) &&
      "en" in fallbackByLocale &&
      isPlainObject((fallbackByLocale as { en: unknown }).en)
    ) {
      const typed = fallbackByLocale as { en: T; es?: T };
      return language === "es" && typed.es ? typed.es : typed.en;
    }
    return fallbackByLocale as T;
  }, [fallbackByLocale, language]);

  const section = cms?.getSectionRaw(pageSlug, sectionId);
  const visible = section ? section.visible !== false : true;

  const data = useMemo(() => {
    if (!section?.data) return fallbackBase;
    const enData = section.data.en as Record<string, unknown> | undefined;
    const locData =
      locale !== "en"
        ? (section.data[locale] as Record<string, unknown> | undefined)
        : undefined;
    return deepMergeLocalized<T>(fallbackBase, enData, locData);
  }, [section, fallbackBase, locale]);

  return {
    data,
    visible,
    sectionKey: `${pageSlug}.${sectionId}`,
  };
}

export function useSiteIdentity() {
  const { language } = useLanguage();
  const fallback = useMemo(
    () => ({
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      dba: siteConfig.dba,
      tagline: siteConfig.tagline[language],
      addressStreet: siteConfig.address.street,
      addressCity: siteConfig.address.city,
      addressState: siteConfig.address.state,
      addressZip: siteConfig.address.zip,
      addressNote: siteConfig.address.note[language],
      phone: siteConfig.contact.phone,
      phoneTel: siteConfig.contact.phoneTel,
      intakePhone: "(972) 325-1598, ext. 1",
      intakePhoneTel: "+19723251598,1",
      fax: siteConfig.contact.fax,
      email: siteConfig.contact.email,
      intakeEmail: "intake@onechh.com",
      hours: siteConfig.hours[language],
      skipToContent:
        language === "es"
          ? "Saltar al contenido principal"
          : "Skip to main content",
    }),
    [language]
  );

  return useCmsSection("global-site", "identity", fallback).data;
}

export interface SiteFormUrls extends Record<string, unknown> {
  requestCareFormUrl: string;
  requestCareFormHeight: string;
  referralsFormUrl: string;
  referralsFormHeight: string;
  cnaApplicationFormUrl: string;
  cnaApplicationFormHeight: string;
  serviceAreaMapUrl: string;
}

export const DEFAULT_FORM_URLS: SiteFormUrls = {
  requestCareFormUrl: "https://form.jotform.com/262855342857165",
  requestCareFormHeight: "690px",
  referralsFormUrl: "https://form.jotform.com/262856103710149",
  referralsFormHeight: "690px",
  cnaApplicationFormUrl:
    "https://api.leadconnectorhq.com/widget/form/CVmf48hEsjtgJ7Wim2tX",
  cnaApplicationFormHeight: "700px",
  serviceAreaMapUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-97.70%2C32.40%2C-96.20%2C33.50&layer=mapnik&marker=32.7767%2C-96.7970",
};

/**
 * Returns CMS-managed embed URLs for all site forms & map iframes.
 */
export function useSiteForms(): SiteFormUrls {
  return useCmsSection<SiteFormUrls>("global-site", "forms", DEFAULT_FORM_URLS)
    .data;
}
