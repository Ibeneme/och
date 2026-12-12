"use client";

import React, { useState } from "react";
import Link from "@/src/components/LocaleLink";
import { ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react";
import type { ICmsSection } from "@/src/lib/db/models/CmsPage";
import { useLanguage } from "@/src/context/LanguageContext";
import { deepMergeLocalized, useCms } from "@/src/context/CmsContext";

function resolveSectionData(section: ICmsSection, locale: string): Record<string, unknown> {
  const enData = (section.data?.en as Record<string, unknown>) || {};
  const locData =
    locale !== "en"
      ? (section.data?.[locale] as Record<string, unknown> | undefined)
      : undefined;
  return deepMergeLocalized<Record<string, unknown>>({}, enData, locData);
}

function asStr(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function asArray<T = Record<string, unknown>>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}

export function DynamicSectionBlock({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: ICmsSection;
}) {
  const { locale } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const d = resolveSectionData(section, locale);
  const sectionKey = `${pageSlug}.${section.id}`;

  if (section.visible === false) return null;

  switch (section.type) {
    case "hero": {
      const badge = asStr(d.badge);
      const title = asStr(d.title, section.label);
      const subtitle = asStr(d.subtitle);
      const ctaLabel = asStr(d.ctaLabel);
      const ctaHref = asStr(d.ctaHref, "/request-care");
      const secondaryLabel = asStr(d.secondaryLabel);
      const secondaryHref = asStr(d.secondaryHref, "/contact");
      const imageUrl = asStr(d.imageUrl);

      return (
        <section
          data-cms-section={sectionKey}
          className="relative w-full overflow-hidden bg-[#07162C] py-20 text-white sm:py-28"
        >
          {imageUrl && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25"
              style={{ backgroundImage: `url(${imageUrl})` }}
            />
          )}
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E4B95A]">
                  {badge}
                </span>
              )}
              <h1 className="ohh-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              {subtitle && (
                <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                  {subtitle}
                </p>
              )}
              {(ctaLabel || secondaryLabel) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {ctaLabel && (
                    <Link
                      href={ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E4B95A] px-7 py-3.5 text-sm font-bold text-[#07162C] transition-opacity hover:opacity-90"
                    >
                      {ctaLabel} <ArrowRight size={16} />
                    </Link>
                  )}
                  {secondaryLabel && (
                    <Link
                      href={secondaryHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#E4B95A]"
                    >
                      {secondaryLabel}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      );
    }

    case "cards": {
      const badge = asStr(d.badge);
      const heading = asStr(d.heading, section.label);
      const description = asStr(d.description);
      const items = asArray<{
        title?: string;
        description?: string;
        imageUrl?: string;
        linkLabel?: string;
        linkHref?: string;
      }>(d.items);

      return (
        <section
          data-cms-section={sectionKey}
          className="w-full bg-[#F4F4F2] py-16 text-[#07162C] sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl space-y-3">
              {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07162C]">
                  {badge}
                </span>
              )}
              <h2 className="ohh-serif text-3xl font-bold tracking-tight text-[#07162C] sm:text-4xl">
                {heading}
              </h2>
              {description && (
                <p className="text-sm leading-relaxed text-[#5B6B7C] sm:text-base">
                  {description}
                </p>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
                >
                  <div className="space-y-4">
                    {item.imageUrl && (
                      <div className="h-44 w-full overflow-hidden rounded-2xl">
                        <img
                          src={item.imageUrl}
                          alt={item.title || ""}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <h3 className="ohh-serif text-xl font-semibold text-[#07162C]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-sm leading-relaxed text-[#5B6B7C]">
                        {item.description}
                      </p>
                    )}
                  </div>
                  {item.linkLabel && item.linkHref && (
                    <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                      <Link
                        href={item.linkHref}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#07162C] hover:text-[#E4B95A]"
                      >
                        {item.linkLabel} <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case "faq": {
      const badge = asStr(d.badge);
      const heading = asStr(d.heading, section.label);
      const description = asStr(d.description);
      const items = asArray<{ question?: string; answer?: string }>(d.items);

      return (
        <section
          data-cms-section={sectionKey}
          className="w-full bg-[#F4F4F2] py-16 text-[#07162C] sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center space-y-3">
              {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07162C]">
                  {badge}
                </span>
              )}
              <h2 className="ohh-serif text-3xl font-bold tracking-tight text-[#07162C] sm:text-4xl">
                {heading}
              </h2>
              {description && (
                <p className="mx-auto max-w-2xl text-sm text-[#5B6B7C] sm:text-base">
                  {description}
                </p>
              )}
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-[#07162C]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E2E8F0] px-6 py-4 text-sm leading-relaxed text-[#5B6B7C]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );
    }

    case "cta": {
      const badge = asStr(d.badge);
      const heading = asStr(d.heading, section.label);
      const description = asStr(d.description);
      const buttonLabel = asStr(d.buttonLabel, "Request Care");
      const buttonHref = asStr(d.buttonHref, "/request-care");

      return (
        <section
          data-cms-section={sectionKey}
          className="w-full bg-[#F4F4F2] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#07162C] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                {badge && (
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E4B95A]">
                    {badge}
                  </span>
                )}
                <h2 className="ohh-serif text-2xl font-bold text-white sm:text-3xl">
                  {heading}
                </h2>
                {description && (
                  <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                    {description}
                  </p>
                )}
              </div>
              <Link
                href={buttonHref}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E4B95A] px-7 py-3.5 text-sm font-bold text-[#07162C] transition-opacity hover:opacity-90"
              >
                {buttonLabel} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      );
    }

    case "split-image": {
      const badge = asStr(d.badge);
      const heading = asStr(d.heading, section.label);
      const body = asStr(d.body);
      const imageUrl = asStr(d.imageUrl, "/images/home_a.jpg");
      const bullets = asArray<string>(d.bullets);
      const ctaLabel = asStr(d.ctaLabel);
      const ctaHref = asStr(d.ctaHref, "/contact");

      return (
        <section
          data-cms-section={sectionKey}
          className="w-full bg-white py-16 text-[#07162C] sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-5 lg:col-span-6">
              {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07162C]">
                  {badge}
                </span>
              )}
              <h2 className="ohh-serif text-3xl font-bold tracking-tight text-[#07162C] sm:text-4xl">
                {heading}
              </h2>
              {body && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#5B6B7C] sm:text-base">
                  {body}
                </p>
              )}
              {bullets.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#07162C]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E4B95A]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {ctaLabel && (
                <div className="pt-2">
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#07162C] px-6 py-3 text-sm font-semibold text-[#E4B95A]"
                  >
                    {ctaLabel} <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F4F4F2] p-2">
                <img
                  src={imageUrl}
                  alt={heading}
                  className="h-80 w-full rounded-2xl object-cover sm:h-96"
                />
              </div>
            </div>
          </div>
        </section>
      );
    }

    default: {
      // rich-text / generic content block
      const badge = asStr(d.badge);
      const heading = asStr(d.heading, section.label);
      const body = asStr(d.body);
      const items = asArray<string>(d.items);

      return (
        <section
          data-cms-section={sectionKey}
          className="w-full bg-[#F4F4F2] py-14 text-[#07162C] sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 sm:p-10 space-y-4">
              {badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07162C]">
                  {badge}
                </span>
              )}
              <h2 className="ohh-serif text-2xl font-bold text-[#07162C] sm:text-3xl">
                {heading}
              </h2>
              {body && (
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#5B6B7C] sm:text-base">
                  {body}
                </p>
              )}
              {items.length > 0 && (
                <ul className="space-y-2 pt-2">
                  {items.map((it, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#07162C]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E4B95A]" />
                      <span>{typeof it === "string" ? it : JSON.stringify(it)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      );
    }
  }
}

export function CmsCustomSections({ pageSlug }: { pageSlug: string }) {
  const { getCustomSections } = useCms();
  const customSections = getCustomSections(pageSlug);
  if (!customSections.length) return null;

  return (
    <>
      {customSections.map((sec) => (
        <DynamicSectionBlock key={sec.id} pageSlug={pageSlug} section={sec} />
      ))}
    </>
  );
}
