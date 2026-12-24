"use client";

import { Car } from "lucide-react";
import { Button, CallButton, Disc, Fold, PageHero } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { withLinks } from "@/src/components/legal/LegalDocument";
import { siteConfig } from "@/src/constants/siteConfig";
import content from "@/src/locales/resources/resources.json";

const RIDES = "/resources/rides-to-medical-appointments";

export default function ResourcesPage() {
  const { language } = useLanguage();
  const { data: t, sectionKey } = useCmsSection("resources", "main", content);

  const faqs = [
    { question: t.faq1Q, answer: t.faq1A },
    { question: t.faq2Q, answer: t.faq2A },
    { question: t.faq3Q, answer: t.faq3A },
    { question: t.faq4Q, answer: t.faq4A },
    { question: t.faq5Q, answer: t.faq5A },
    { question: t.faq6Q, answer: t.faq6A },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={`${t.titleMain} ${t.titleHighlight} ${t.titleEnd}`}
        lead={t.description}
      >
        <div className="acts">
          <CallButton href={`tel:${siteConfig.contact.phoneTel}`} kind="blue">
            {t.callBtn} {siteConfig.contact.phone}
          </CallButton>
          <Button href={RIDES} kind="line" icon={Car}>
            {language === "es" ? "Guía de transporte médico" : "Medical transportation guide"}
          </Button>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap split split-wide">
          <div>
            <h2>{t.faqTitle}</h2>
            <p className="lead">{t.faqDesc}</p>
          </div>
          {/* Closed answers stay in the page, so search engines and AI tools can read them. */}
          <div className="acc">
            {faqs.map((faq, i) => (
              <Fold key={faq.question} title={faq.question} open={i === 0}>
                <p>{withLinks(faq.answer)}</p>
              </Fold>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div className="panel">
            <Disc icon={Car} />
            <h2 className="mt-4 text-[1.875rem]">{t.featuredTitle}</h2>
            <p>{t.featuredDesc}</p>
            <div className="acts">
              <Button href={RIDES}>{t.featuredBtn}</Button>
            </div>
          </div>
          <div className="panel panel-gold">
            <h2 className="text-[1.875rem]">{t.urgentTitle}</h2>
            <p>{t.urgentDesc}</p>
            <div className="acts">
              <CallButton href="tel:911" kind="line">
                {t.call911}
              </CallButton>
            </div>
          </div>
        </div>
      </section>

      <CmsCustomSections pageSlug="resources" />
    </div>
  );
}
