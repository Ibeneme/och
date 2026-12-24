"use client";

import { Mail, Phone, Printer } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteForms } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { Checks, Disc, PageHero } from "@/src/components/ui";
import JotformEmbed, { withSourcePage } from "@/src/components/JotformEmbed";
import ServiceCoordinatorsBlock from "@/src/components/ServiceCoordinatorsBlock";
import { withLinks } from "@/src/components/legal/LegalDocument";
import { siteConfig } from "@/src/constants/siteConfig";
import content from "@/src/locales/resources/referrals.json";

export default function ReferralsPage() {
  const { language } = useLanguage();
  const es = language === "es";
  const forms = useSiteForms();
  const { data: t, sectionKey } = useCmsSection("referrals", "main", content);

  return (
    <div data-cms-section={sectionKey}>
      <PageHero title={`${t.titleMain} ${t.titleHighlight}`} lead={t.description} />

      <section id="methods" className="sec">
        <div className="wrap cols-3 mt-0!">
          <div className="panel panel-gold">
            <Disc icon={Phone} />
            <h2 className="mt-4! text-2xl">
              {t.phoneIntakeTitle || "New patients & referrals"}
            </h2>
            <p>
              <a href="tel:+19723251598,1">
                <b className="text-inherit">(972) 325-1598, ext. 1</b>
              </a>
            </p>
            <p>
              {es ? "Oficina principal: (972) 325-1598" : "Main office: (972) 325-1598"}
            </p>
          </div>
          <div className="panel panel-gold">
            <Disc icon={Printer} />
            <h2 className="mt-4! text-2xl">{t.secureFaxTitle}</h2>
            <p>
              <b>{siteConfig.contact.fax}</b>
            </p>
            <p>
              {es
                ? "Disponible las 24 horas para expedientes clínicos seguros."
                : "Available 24/7 for secure clinical records."}
            </p>
          </div>
          <div className="panel panel-gold">
            <Disc icon={Mail} />
            <h2 className="mt-4! text-2xl">Email intake</h2>
            <p>
              <a href="mailto:intake@onechh.com">
                <b className="text-inherit">intake@onechh.com</b>
              </a>
            </p>
            <p>
              {es
                ? "intake@onechh.com — para avisos de referencia y coordinación. Envíe la documentación clínica por fax seguro al 972-674-2923."
                : "intake@onechh.com — for referral notification and coordination. Please send clinical documentation by secure fax to 972-674-2923."}
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>{t.partnerTitle}</h2>
            <p className="lead">{t.partnerDesc}</p>
            <Checks items={t.partners} />
            {t.familiesLine ? <p className="mt-6">{withLinks(t.familiesLine)}</p> : null}
          </div>
          <div>
            <h2>{t.scopeTitle}</h2>
            <p className="lead">{t.scopeDesc}</p>
            <Checks items={t.scopeItems} />
          </div>
        </div>
      </section>

      {/* Same block as Personal Attendant Services */}
      <ServiceCoordinatorsBlock />

      <section id="referral-form" className="sec sec-sky">
        <div className="wrap-text">
          <h2>{t.formTitle}</h2>
          <p className="lead mb-8">{t.formSubtitle}</p>
          <JotformEmbed
            url={withSourcePage(
              forms.referralsFormUrl || "https://form.jotform.com/262856103710149",
              "/referrals"
            )}
            height={forms.referralsFormHeight || "690px"}
            title={es ? "Referir a un paciente" : "Refer a Patient"}
            analyticsEvent="referral_form_submitted"
          />
        </div>
      </section>

      <CmsCustomSections pageSlug="referrals" />
    </div>
  );
}
