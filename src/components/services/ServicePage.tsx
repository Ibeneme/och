"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Band,
  Button,
  CallButton,
  Checks,
  PageHero,
  Photo,
  Points,
} from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";

export interface ServiceItem {
  title: string;
  desc: string;
  featured?: boolean;
}

/** Wording every service page has. Pages may carry more for their own extra sections. */
interface ServiceContent extends Record<string, unknown> {
  titleMain: string;
  titleHighlight: string;
  description: string;
  callUs: string;
  requestCare?: string;
  /** Same button, where a page has always called it this. */
  requestConsultation?: string;
  cardTitle?: string;
  cardSub?: string;
  cardDesc?: string;
  overviewTitle: string;
  overviewDesc: string;
  features?: string[];
  checklist?: string[];
  servicesTitle: string;
  servicesDesc: string;
  servicesList: ServiceItem[];
  mostRequested?: string;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaContact?: string;
}

/**
 * Shared layout for the service pages: what it is and how to start, an
 * overview, everything the service covers, and a yellow band to get in touch.
 */
export default function ServicePage<T extends ServiceContent>({
  slug,
  content,
  photo,
  overviewPhoto,
  icons,
  heroExtra,
  afterHero,
  beforeServices,
  afterServices,
}: {
  /** CMS page, e.g. "services/wound-care". */
  slug: string;
  content: { en: T; es: T };
  /** Photo at the top, in the house shape. */
  photo: string;
  overviewPhoto: string;
  /** One per item in the services list, in order. */
  icons: LucideIcon[];
  heroExtra?: (t: T) => ReactNode;
  afterHero?: (t: T) => ReactNode;
  beforeServices?: (t: T) => ReactNode;
  afterServices?: (t: T) => ReactNode;
}) {
  const { data: t, sectionKey } = useCmsSection<T>(slug, "main", content);

  const requestLabel = t.requestCare ?? t.requestConsultation;

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={`${t.titleMain} ${t.titleHighlight}`}
        lead={t.description}
        image={photo}
        cardTitle={t.cardTitle ?? (t.cardDesc && t.cardSub)}
        cardText={t.cardDesc}
      >
        {heroExtra?.(t)}
        <div className="acts">
          {requestLabel && (
            <Button href="/request-care" kind="sun">
              {requestLabel}
            </Button>
          )}
          <CallButton>{t.callUs}</CallButton>
        </div>
      </PageHero>

      {afterHero?.(t)}

      <section className="sec">
        <div className="wrap split items-center!">
          <Photo src={overviewPhoto} />
          <div>
            <h2>{t.overviewTitle}</h2>
            <p className="lead">{t.overviewDesc}</p>
            <Checks items={t.features ?? t.checklist ?? []} />
          </div>
        </div>
      </section>

      {beforeServices?.(t)}

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t.servicesTitle}</h2>
          <p className="lead">{t.servicesDesc}</p>
          <Points
            items={t.servicesList.map((s, i) => ({
              icon: icons[i],
              title: s.title,
              desc: (
                <>
                  {s.featured && t.mostRequested && (
                    <b className="block">{t.mostRequested}</b>
                  )}
                  {s.desc}
                </>
              ),
            }))}
          />
          {afterServices?.(t)}
        </div>
      </section>

      {t.ctaTitle && t.ctaContact && (
        <Band title={t.ctaTitle} text={t.ctaDesc}>
          <CallButton kind="blue">{t.callUs}</CallButton>
          <Button href="/contact" kind="line">
            {t.ctaContact}
          </Button>
        </Band>
      )}

      <CmsCustomSections pageSlug={slug} />
    </div>
  );
}
