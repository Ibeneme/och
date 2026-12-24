"use client";

import Link from "@/src/components/LocaleLink";
import { Band, Button, CallButton, PageHero } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { siteConfig } from "@/src/constants/siteConfig";
import { COUNTIES, COUNTY_COUNT, cityPageHref, countyAnchor } from "@/src/constants/serviceArea";
import ZipConfirmation from "./ZipConfirmation";

const COPY = {
  en: {
    h1: "Home Health Care Across the Dallas–Fort Worth Metroplex",
    intro:
      "One Community Home Health serves clients across eight North Texas counties. Our nurses, therapists, and aides travel to you — at home, in an assisted living community, or wherever you are recovering.",
    county: (n: string) => `${n} County`,
    citiesCount: (n: number) => `${n} cities`,
    linkedNote: "Cities with a dedicated page are linked.",
    medicaid:
      "These eight counties line up with the two Texas Medicaid managed-care service areas we operate in: the Dallas service area (Collin, Dallas, Ellis, Kaufman, and Rockwall) and the Tarrant service area (Denton, Johnson, and Tarrant).",
    closeLead: "Don't see your city?",
    closeRest:
      "— we serve all eight counties listed above and can confirm your address in one call.",
    callPrefix: "Call",
    request: "Request care",
    refer: "Refer a patient",
    office: "Our office",
    visitNote: "By appointment only",
  },
  es: {
    h1: "Atención médica en el hogar en todo el Metroplex de Dallas–Fort Worth",
    intro:
      "One Community Home Health atiende a clientes en ocho condados del norte de Texas. Nuestras enfermeras, terapeutas y asistentes van a donde usted está: en casa, en una comunidad de vida asistida o dondequiera que se esté recuperando.",
    county: (n: string) => `Condado de ${n}`,
    citiesCount: (n: number) => `${n} ciudades`,
    linkedNote: "Las ciudades con página propia tienen enlace.",
    medicaid:
      "Estos ocho condados coinciden con las dos áreas de servicio de atención administrada de Medicaid de Texas en las que operamos: el área de Dallas (Collin, Dallas, Ellis, Kaufman y Rockwall) y el área de Tarrant (Denton, Johnson y Tarrant).",
    closeLead: "¿No ve su ciudad?",
    closeRest:
      "— atendemos los ocho condados mencionados arriba y podemos confirmar su dirección en una sola llamada.",
    callPrefix: "Llame al",
    request: "Solicitar atención",
    refer: "Referir a un paciente",
    office: "Nuestra oficina",
    visitNote: "Solo con cita previa",
  },
} as const;

export default function ServiceAreaPage() {
  const { language } = useLanguage();
  const lang = language === "es" ? "es" : "en";
  const baseCopy = COPY[lang];
  const { data: cmsCopy, sectionKey } = useCmsSection("service-area", "main", {
    en: {
      h1: COPY.en.h1,
      intro: COPY.en.intro,
      linkedNote: COPY.en.linkedNote,
      medicaid: COPY.en.medicaid,
      closeLead: COPY.en.closeLead,
      closeRest: COPY.en.closeRest,
      callPrefix: COPY.en.callPrefix,
      request: COPY.en.request,
      refer: COPY.en.refer,
      office: COPY.en.office,
      visitNote: COPY.en.visitNote,
    },
    es: {
      h1: COPY.es.h1,
      intro: COPY.es.intro,
      linkedNote: COPY.es.linkedNote,
      medicaid: COPY.es.medicaid,
      closeLead: COPY.es.closeLead,
      closeRest: COPY.es.closeRest,
      callPrefix: COPY.es.callPrefix,
      request: COPY.es.request,
      refer: COPY.es.refer,
      office: COPY.es.office,
      visitNote: COPY.es.visitNote,
    },
  });
  const t = { ...baseCopy, ...cmsCopy };
  const { phone, phoneTel } = siteConfig.contact;

  return (
    <div data-cms-section={sectionKey}>
      <PageHero title={t.h1} lead={t.intro}>
        <ZipConfirmation className="mt-6" />
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <p>
            <b>
              {COUNTY_COUNT} {lang === "es" ? "condados" : "counties"}
            </b>
            . {t.linkedNote}
          </p>
          <div className="cols-2 mt-6! gap-6!">
            {COUNTIES.map((county) => (
              <section
                key={county.key}
                aria-labelledby={countyAnchor(county.key)}
                className="panel"
              >
                <h2 id={countyAnchor(county.key)} className="text-[1.75rem]">
                  {t.county(county.name)}
                </h2>
                <p className="mt-1!">{t.citiesCount(county.cities.length)}</p>
                <ul className="chips">
                  {county.cities.map((city) => {
                    const href = cityPageHref(city);
                    return (
                      <li key={city}>
                        {href ? <Link href={href}>{city}</Link> : <span>{city}</span>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-10 max-w-[50rem]">{t.medicaid}</p>
        </div>
      </section>

      <Band
        title={t.closeLead}
        text={
          <>
            <a href={`tel:${phoneTel}`}>
              {t.callPrefix} {phone}
            </a>{" "}
            {t.closeRest}
            <span className="mt-3 block">
              {t.office}: {siteConfig.address.full}. {siteConfig.address.note[lang]}
            </span>
          </>
        }
      >
        <Button href="/request-care">{t.request}</Button>
        <CallButton href={`tel:${phoneTel}`}>{phone}</CallButton>
        <Button href="/referrals" kind="line">
          {t.refer}
        </Button>
      </Band>

      <CmsCustomSections pageSlug="service-area" />
    </div>
  );
}
