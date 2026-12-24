"use client";

import Script from "next/script";
import Link from "@/src/components/LocaleLink";
import { Band, Button, Checks, PageHero, Steps } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteForms } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { siteConfig } from "@/src/constants/siteConfig";
import content from "@/src/locales/resources/cna-application.json";

export default function CNATalentNetworkPage() {
  const { language } = useLanguage();
  const { data: t, sectionKey } = useCmsSection("careers/cna-home-health-aide-application", "main", content);
  const forms = useSiteForms();
  const cnaFormUrl =
    forms.cnaApplicationFormUrl ||
    "https://api.leadconnectorhq.com/widget/form/CVmf48hEsjtgJ7Wim2tX";
  const cnaFormHeight = forms.cnaApplicationFormHeight || "700px";

  const processSteps = [
    { title: t.step1Title, desc: t.step1Copy },
    { title: t.step2Title, desc: t.step2Copy },
    { title: t.step3Title, desc: t.step3Copy },
    { title: t.step4Title, desc: t.step4Copy },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero title={`${t.titleMain} ${t.titleHighlight}`} lead={t.quote}>
        <div className="acts">
          <Button href="#apply" kind="sun">
            {t.formTitle}
          </Button>
        </div>
        <Checks items={[t.secure, t.directRoute]} />
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{t.processHeader}</h2>
          <Steps columns={4} items={processSteps} />
        </div>
      </section>

      <section id="apply" className="sec">
        <div className="wrap-text">
          <h2>{t.formTitle}</h2>
          <p className="lead mb-8">{t.formDesc}</p>
          {/* Careers - CNA/HHA Application (EN). Embed code supplied by the client;
              do not alter the form's fields or wording (carrier-reviewed consent text). */}
          <div className="frame">
            <iframe
              src={cnaFormUrl}
              style={{ width: "100%", height: "100%", minHeight: cnaFormHeight, border: "none", borderRadius: "8px" }}
              id="inline-CVmf48hEsjtgJ7Wim2tX"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Careers - CNA/HHA Application (EN)"
              data-height="2923"
              data-layout-iframe-id="inline-CVmf48hEsjtgJ7Wim2tX"
              data-form-id="CVmf48hEsjtgJ7Wim2tX"
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title="Careers - CNA/HHA Application (EN)"
            />
            <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
          </div>
          <p className="mt-4">
            {language === "es" ? "Consulte nuestros " : "See our "}
            <Link href="/terms-of-service">
              {language === "es" ? "Términos de SMS" : "SMS Terms"}
            </Link>
            {language === "es" ? " y nuestra " : " and "}
            <Link href="/privacy-policy">
              {language === "es" ? "Política de Privacidad" : "Privacy Policy"}
            </Link>
            .
          </p>
        </div>
      </section>

      <Band title={t.talkItThrough} text={t.reachTeam}>
        <Button href={`mailto:${siteConfig.contact.email}`}>{t.emailUs}</Button>
        <Button href="/employee-resources" kind="line">
          {t.resourcesHub}
        </Button>
      </Band>

      <CmsCustomSections pageSlug="careers/cna-home-health-aide-application" />
    </div>
  );
}
