"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  type Locale,
  type SiteLocale,
  contentLocale,
  switchLocalePath,
} from "@/src/i18n/config";
import type { LanguageDTO } from "@/src/lib/cms/serverData";

interface LanguageContextType {
  /** Legacy binary content language ("en" | "es") for compatibility. */
  language: Locale;
  /** Active language code from URL / CMS (e.g. "en", "es", "fr", "de", ...). */
  locale: SiteLocale;
  /** Enabled languages loaded dynamically from MongoDB. */
  languages: LanguageDTO[];
  /** Metadata for the active language. */
  currentLanguage: LanguageDTO;
  /** Navigates to the same page in another language. */
  setLanguage: (lang: SiteLocale) => void;
  t: (key: string) => string;
}

const DEFAULT_LANG: LanguageDTO = {
  code: "en",
  name: "English",
  short: "EN",
  flag: "🇺🇸",
  htmlLang: "en",
  og: "en_US",
  rtl: false,
  enabled: true,
  isDefault: true,
  sortOrder: 0,
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({
  locale,
  languages,
  children,
}: {
  locale: SiteLocale;
  languages: LanguageDTO[];
  children: ReactNode;
}) {
  const router = useRouter();

  const availableLanguages = useMemo(
    () => (languages && languages.length > 0 ? languages : [DEFAULT_LANG]),
    [languages]
  );

  const currentLanguage = useMemo(
    () =>
      availableLanguages.find((l) => l.code === locale) ||
      availableLanguages.find((l) => l.isDefault) ||
      availableLanguages[0] ||
      DEFAULT_LANG,
    [availableLanguages, locale]
  );

  const setLanguage = useCallback(
    (lang: SiteLocale) => {
      if (lang === locale) return;
      const { pathname, search, hash } = window.location;
      router.push(`${switchLocalePath(pathname, lang)}${search}${hash}`);
    },
    [locale, router]
  );

  const t = useCallback((key: string): string => key, []);

  const value = useMemo(
    () => ({
      language: contentLocale(locale),
      locale,
      languages: availableLanguages,
      currentLanguage,
      setLanguage,
      t,
    }),
    [locale, availableLanguages, currentLanguage, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
