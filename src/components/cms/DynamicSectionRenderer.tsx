"use client";

import {
  Band,
  Button,
  Checks,
  Fold,
  PageHero,
  Photo,
  SmartLink,
} from "@/src/components/ui";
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

/** One section an editor added in the CMS, in the site's own layout. */
export function DynamicSectionBlock({
  pageSlug,
  section,
}: {
  pageSlug: string;
  section: ICmsSection;
}) {
  const { locale } = useLanguage();

  if (section.visible === false) return null;

  const d = resolveSectionData(section, locale);
  const sectionKey = `${pageSlug}.${section.id}`;
  const badge = asStr(d.badge);
  const heading = asStr(d.heading, section.label);
  const description = asStr(d.description);
  const headingBlock = (
    <>
      <h2>{heading}</h2>
      {badge && (
        <p className="lead">
          <b>{badge}</b>
        </p>
      )}
      {description && <p className="lead">{description}</p>}
    </>
  );

  switch (section.type) {
    case "hero": {
      const ctaLabel = asStr(d.ctaLabel);
      const secondaryLabel = asStr(d.secondaryLabel);
      return (
        <div data-cms-section={sectionKey}>
          <PageHero
            title={asStr(d.title, section.label)}
            lead={asStr(d.subtitle)}
            image={asStr(d.imageUrl) || undefined}
          >
            {badge && (
              <p className="mt-4">
                <b>{badge}</b>
              </p>
            )}
            {(ctaLabel || secondaryLabel) && (
              <div className="acts">
                {ctaLabel && (
                  <Button href={asStr(d.ctaHref, "/request-care")} kind="sun">
                    {ctaLabel}
                  </Button>
                )}
                {secondaryLabel && (
                  <Button href={asStr(d.secondaryHref, "/contact")} kind="line">
                    {secondaryLabel}
                  </Button>
                )}
              </div>
            )}
          </PageHero>
        </div>
      );
    }

    case "cards": {
      const items = asArray<{
        title?: string;
        description?: string;
        imageUrl?: string;
        linkLabel?: string;
        linkHref?: string;
      }>(d.items);
      return (
        <section data-cms-section={sectionKey} className="sec">
          <div className="wrap">
            {headingBlock}
            <div className="cols-3">
              {items.map((item, i) => (
                <div key={i} className="panel">
                  {item.imageUrl && (
                    <Photo src={item.imageUrl} className="photo mb-5 aspect-16/10" />
                  )}
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                  {item.linkLabel && item.linkHref && (
                    <p>
                      <SmartLink href={item.linkHref}>
                        <b className="text-inherit">{item.linkLabel}</b>
                      </SmartLink>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case "faq": {
      const items = asArray<{ question?: string; answer?: string }>(d.items);
      return (
        <section data-cms-section={sectionKey} className="sec">
          <div className="wrap split split-wide">
            <div>{headingBlock}</div>
            <div className="acc">
              {items.map((item, i) => (
                <Fold key={i} title={item.question} open={i === 0}>
                  <p className="whitespace-pre-line">{item.answer}</p>
                </Fold>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case "cta":
      return (
        <div data-cms-section={sectionKey}>
          <Band
            title={heading}
            text={
              <>
                {badge && <b className="block">{badge}</b>}
                {description}
              </>
            }
          >
            <Button href={asStr(d.buttonHref, "/request-care")}>
              {asStr(d.buttonLabel, "Request Care")}
            </Button>
          </Band>
        </div>
      );

    case "split-image": {
      const body = asStr(d.body);
      const bullets = asArray<string>(d.bullets);
      const ctaLabel = asStr(d.ctaLabel);
      return (
        <section data-cms-section={sectionKey} className="sec">
          <div className="wrap split items-center">
            <div>
              {headingBlock}
              {body && <p className="mt-4 whitespace-pre-line">{body}</p>}
              {bullets.length > 0 && <Checks items={bullets} />}
              {ctaLabel && (
                <div className="acts">
                  <Button href={asStr(d.ctaHref, "/contact")}>{ctaLabel}</Button>
                </div>
              )}
            </div>
            <Photo src={asStr(d.imageUrl, "/images/home_a.jpg")} alt={heading} />
          </div>
        </section>
      );
    }

    default: {
      // Plain text block
      const body = asStr(d.body);
      const items = asArray<unknown>(d.items);
      return (
        <section data-cms-section={sectionKey} className="sec">
          <div className="wrap-text">
            {headingBlock}
            {body && <p className="mt-4 whitespace-pre-line">{body}</p>}
            {items.length > 0 && (
              <Checks
                items={items.map((it) => (typeof it === "string" ? it : JSON.stringify(it)))}
              />
            )}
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
