"use client";

import Link from "@/src/components/LocaleLink";
import { ChevronRight } from "lucide-react";
import { Band, Button, CallButton, Checks, PageHero } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { siteConfig } from "@/src/constants/siteConfig";
import {
  SERVICE_AREA_PATH,
  cityNameFromSlug,
  cityPageHref,
  type CitySlug,
} from "@/src/constants/serviceArea";
import { CITY_CONTENT } from "@/src/content/cityPages";
import { PAGES, type PageKey } from "@/src/seo/pages";
import ZipConfirmation from "./ZipConfirmation";
import RequestCareEmbed from "@/src/components/RequestCareEmbed";

/** Every service page, labelled from the SEO registry so titles stay in sync. */
const SERVICE_KEYS: PageKey[] = [
  "skilledNursing", "physicalTherapy", "occupationalTherapy", "speechTherapy",
  "homeHealthAide", "medicalSocial", "woundCare", "postSurgical",
  "chronicDisease", "medicationManagement", "fallPrevention", "pediatric",
  "adultsWithDisabilities", "veteranCare", "companionCare", "respiteCare",
  "dailyLifestyle", "personalAttendant", "getPaidToCare",
];

/** Insurance rows (title, note), matching the Insurance page. */
const INSURANCE_ROWS = {
  en: [
    ["Medicare", "Parts A and B"],
    ["Texas Medicaid (STAR+PLUS, STAR, STAR Kids, CHIP)", "Accepted"],
    ["Molina Healthcare of Texas", "Accepted"],
    ["Superior HealthPlan", "Accepted"],
    ["UnitedHealthcare Community Plan", "Accepted"],
    ["Wellpoint Texas", "Accepted"],
    ["Aetna Better Health of Texas", "Accepted"],
    ["VA Community Care", "Requires VA referral and authorization"],
    ["Private pay", "Accepted"],
  ],
  es: [
    ["Medicare", "Partes A y B"],
    ["Medicaid de Texas (STAR+PLUS, STAR, STAR Kids, CHIP)", "Aceptado"],
    ["Molina Healthcare of Texas", "Aceptado"],
    ["Superior HealthPlan", "Aceptado"],
    ["UnitedHealthcare Community Plan", "Aceptado"],
    ["Wellpoint Texas", "Aceptado"],
    ["Aetna Better Health of Texas", "Aceptado"],
    ["VA Community Care", "Requiere remisión y autorización del VA"],
    ["Pago privado", "Aceptado"],
  ],
} as const;

const COPY = {
  en: {
    h1: (c: string) => `Home Health Care in ${c}, Texas`,
    request: "Request care",
    refer: "Refer a patient",
    driveTitle: "From our Grand Prairie office",
    drive: (a: number, b: number) =>
      `About ${a}–${b} minutes by car, depending on traffic`,
    nearbyTitle: "Nearby communities we also serve",
    hospitalsTitle: (c: string) => `Hospitals in and around ${c}`,
    hospitalsNote:
      "Listed for local context. Wherever you or your family member was treated, we coordinate with the discharge team and your physician.",
    servicesTitle: (c: string) => `Services available in ${c}`,
    servicesDesc:
      "Skilled clinical care and in-home support, ordered by your physician or arranged by your family.",
    insuranceTitle: "Insurance and payment",
    insuranceDesc:
      "We work with Medicare, Texas Medicaid, several managed-care plans, VA Community Care, and private pay. Coverage depends on your plan and eligibility, so we verify benefits before care begins.",
    insuranceLink: "See insurance & payment options",
    ctaTitle: (c: string) => `Ready to start care in ${c}?`,
    ctaDesc:
      "Tell us about your situation and our intake team will follow up, or send a referral if you are a physician, hospital, or care partner.",
    backTitle: "See every community we serve",
    backLink: "All 8 counties we serve",
  },
  es: {
    h1: (c: string) => `Atención médica en el hogar en ${c}, Texas`,
    request: "Solicitar atención",
    refer: "Referir a un paciente",
    driveTitle: "Desde nuestra oficina de Grand Prairie",
    drive: (a: number, b: number) =>
      `Aproximadamente ${a}–${b} minutos en auto, según el tráfico`,
    nearbyTitle: "Comunidades cercanas que también atendemos",
    hospitalsTitle: (c: string) => `Hospitales en ${c} y sus alrededores`,
    hospitalsNote:
      "Se mencionan como contexto local. Sin importar dónde lo hayan atendido a usted o a su familiar, coordinamos con el equipo de alta y con su médico.",
    servicesTitle: (c: string) => `Servicios disponibles en ${c}`,
    servicesDesc:
      "Atención clínica especializada y apoyo en el hogar, ordenados por su médico o gestionados por su familia.",
    insuranceTitle: "Seguros y formas de pago",
    insuranceDesc:
      "Trabajamos con Medicare, Medicaid de Texas, varios planes de atención administrada, VA Community Care y pago privado. La cobertura depende de su plan y elegibilidad, por lo que verificamos los beneficios antes de iniciar la atención.",
    insuranceLink: "Ver seguros y opciones de pago",
    ctaTitle: (c: string) => `¿Listo para comenzar la atención en ${c}?`,
    ctaDesc:
      "Cuéntenos su situación y nuestro equipo de admisión se comunicará con usted, o envíe un referido si es médico, hospital o socio de atención.",
    backTitle: "Vea todas las comunidades que atendemos",
    backLink: "Los 8 condados que atendemos",
  },
} as const;

export default function CityPage({ slug }: { slug: CitySlug }) {
  const { language } = useLanguage();
  const lang = language === "es" ? "es" : "en";
  const t = COPY[lang];
  const { phone, phoneTel } = siteConfig.contact;

  const city = cityNameFromSlug(slug);
  const data = CITY_CONTENT[slug];
  const { data: cmsCity } = useCmsSection("home-health-care", slug, {
    en: {
      p1: data.en.p1,
      p2: data.en.p2,
      p3: data.en.p3,
      hospitals: data.hospitals,
      neighbors: data.neighbors,
    },
    es: {
      p1: data.es.p1,
      p2: data.es.p2,
      p3: data.es.p3,
      hospitals: data.hospitals,
      neighbors: data.neighbors,
    },
  });
  const copy = { p1: cmsCity.p1, p2: cmsCity.p2, p3: cmsCity.p3 };

  return (
    <div data-cms-page="home-health-care">
      <PageHero title={t.h1(city)} lead={copy.p1}>
        <div className="acts">
          <Button href="/request-care" kind="sun">
            {t.request}
          </Button>
          <Button href="/referrals" kind="line">
            {t.refer}
          </Button>
          <CallButton href={`tel:${phoneTel}`}>{phone}</CallButton>
        </div>
        <ZipConfirmation className="mt-6" />
      </PageHero>

      <section className="sec">
        <div className="wrap split split-form">
          <div>
            <p className="lead mt-0! max-w-none!">{copy.p2}</p>
            <p className="lead max-w-none!">{copy.p3}</p>
            <h2 className="mt-10 text-[1.875rem]">{t.nearbyTitle}</h2>
            <ul className="chips">
              {data.neighbors.map((n) => {
                const href = cityPageHref(n);
                return (
                  <li key={n}>
                    {href ? <Link href={href}>{n}</Link> : <span>{n}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid gap-6">
            <div className="panel panel-gold">
              <h2 className="text-2xl">{t.driveTitle}</h2>
              <p>
                <b>{t.drive(data.driveMin[0], data.driveMin[1])}</b>
              </p>
              <p>{siteConfig.address.full}</p>
            </div>
            <div className="panel">
              <h2 className="text-2xl">{t.hospitalsTitle(city)}</h2>
              <Checks items={[...data.hospitals]} />
              <p className="small mt-5!">{t.hospitalsNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t.servicesTitle(city)}</h2>
          <p className="lead">{t.servicesDesc}</p>
          <ul className="linklist linklist-3">
            {SERVICE_KEYS.map((key) => (
              <li key={key}>
                <Link href={PAGES[key].path}>
                  <b>{PAGES[key][lang].title}</b>
                  <ChevronRight size={24} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>{t.insuranceTitle}</h2>
            <p className="lead">{t.insuranceDesc}</p>
            <div className="acts">
              <Button href="/insurance-payment-options" kind="line">
                {t.insuranceLink}
              </Button>
            </div>
          </div>
          <ul className="tiles">
            {INSURANCE_ROWS[lang].map(([title, note]) => (
              <li key={title}>
                <b>{title}</b>
                <span className="block">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band title={t.ctaTitle(city)} text={t.ctaDesc}>
        <Button href="/request-care">{t.request}</Button>
        <Button href="/referrals" kind="line">
          {t.refer}
        </Button>
      </Band>

      <section id="request-care-form" className="sec">
        <div className="wrap split split-form">
          <RequestCareEmbed sourcePage={`/home-health-care/${slug}`} lazy />
          <div className="stack">
            <ZipConfirmation />
            <p>
              {t.backTitle}: <Link href={SERVICE_AREA_PATH}>{t.backLink}</Link>
            </p>
          </div>
        </div>
      </section>

      <CmsCustomSections pageSlug="home-health-care" />
    </div>
  );
}
