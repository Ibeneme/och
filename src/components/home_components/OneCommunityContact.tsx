"use client";

import Link from "@/src/components/LocaleLink";
import {
  MapPin,
  Phone,
  Printer,
  Mail,
  Clock,
  Building2,
  UserCheck,
  ArrowRight,
} from "lucide-react";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";
import {
  COUNTY_COUNT,
  FEATURED_CITIES,
  SERVICE_AREA_PATH,
  cityPageHref,
} from "@/src/constants/serviceArea";
import ZipConfirmation from "@/src/components/service-area/ZipConfirmation";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading = "ohh-serif font-bold leading-tight tracking-tight text-white";

const defaultContact = {
  en: {
    badge: "One Community Home Health",
    heading: "Reach a real person.",
    description:
      "Our intake team answers referrals, scheduling questions, and general inquiries Monday through Friday, 9:00 a.m. to 5:00 p.m.",
    callLabel: "Call intake",
    callNumber: "(972) 325-1598, ext. 1",
    faxLabel: "Fax a referral",
    faxNumber: "972-674-2923",
    emailLabel: "Email us",
    emailAddress: "intake@onechh.com",
    officeTitle: "Office & Administration",
    officeSubtitle:
      "JACOP Healthcare Services, Inc., doing business as One Community Home Health",
    officeLocation: "Office location",
    adminHours: "Administrative hours",
    hoursText: "Mon–Fri, 9:00 AM – 5:00 PM",
    appointmentOnly: "Office visits by appointment only",
    communitiesServed: "Communities we serve",
    seeAllCounties: `See all ${COUNTY_COUNT} counties we serve →`,
    teamTitle: "Join our care team",
    teamDesc:
      "Certified nurse aides and home health aides are invited to join our talent network for home care assignments across the metroplex.",
    applyBtn: "Apply as a CNA",
  },
  es: {
    badge: "One Community Home Health",
    heading: "Comuníquese con una persona real.",
    description:
      "Nuestro equipo de admisión responde a referencias, preguntas de programación y consultas generales de lunes a viernes, de 9:00 a.m. a 5:00 p.m.",
    callLabel: "Llamar a admisión",
    callNumber: "(972) 325-1598, ext. 1",
    faxLabel: "Enviar referencia por fax",
    faxNumber: "972-674-2923",
    emailLabel: "Envíenos un correo electrónico",
    emailAddress: "intake@onechh.com",
    officeTitle: "Oficina y Administración",
    officeSubtitle:
      "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health",
    officeLocation: "Ubicación de la oficina",
    adminHours: "Horario administrativo",
    hoursText: "Lun–Vie, 9:00 AM – 5:00 PM",
    appointmentOnly: "Visitas a la oficina solo con cita previa",
    communitiesServed: "Comunidades a las que servimos",
    seeAllCounties: `Ver los ${COUNTY_COUNT} condados que atendemos →`,
    teamTitle: "Únase a nuestro equipo de atención",
    teamDesc:
      "Se invita a auxiliares de enfermería certificados (CNA) y asistentes de salud en el hogar a unirse a nuestra red de talento para trabajos de atención en el hogar en todo el área metropolitana.",
    applyBtn: "Aplicar como CNA",
  },
};

export default function OneCommunityContact() {
  const site = useSiteIdentity();
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "contact-intake",
    defaultContact
  );

  if (!visible) return null;

  const fullAddress = `${site.addressStreet}, ${site.addressCity}, ${site.addressState} ${site.addressZip}`;
  // "(972) 325-1598, ext. 1" -> "tel:+19723251598,1" (the comma makes the phone dial the extension)
  const callText = t.callNumber || site.intakePhone;
  const callDigits = callText.split(/ext/i)[0].replace(/[^0-9]/g, "").slice(-10);
  const callExt = callText.match(/ext\.?\s*(\d+)/i)?.[1];
  const callHref = `tel:+1${callDigits}${callExt ? `,${callExt}` : ""}`;

  return (
    <section
      data-cms-section={sectionKey}
      className="relative overflow-hidden bg-[#07162C] py-20 text-white lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(228,185,90,0.06), transparent 60%)",
        }}
      />

      <div className={`${wrap} relative z-10 space-y-12`}>
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E4B95A]">
            <span className="h-2 w-2 rounded-full bg-[#E4B95A] animate-pulse" />
            {t.badge}
          </span>
          <h2 className={`${heading} text-4xl sm:text-5xl lg:text-6xl`}>
            {t.heading}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            href={callHref}
            className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-white/5 p-7 transition-colors hover:border-[#E4B95A]"
          >
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E4B95A]/15 text-[#E4B95A]">
              <Phone size={20} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold uppercase tracking-wider text-white/50">
                {t.callLabel}
              </div>
              <div className="font-mono text-xl font-bold text-white group-hover:text-[#E4B95A] transition-colors">
                {t.callNumber}
              </div>
            </div>
          </a>

          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/5 p-7">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E4B95A]/15 text-[#E4B95A]">
              <Printer size={20} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold uppercase tracking-wider text-white/50">
                {t.faxLabel}
              </div>
              <div className="font-mono text-xl font-bold text-white">
                {t.faxNumber}
              </div>
            </div>
          </div>

          <a
            href={`mailto:${t.emailAddress}`}
            className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-white/5 p-7 transition-colors hover:border-[#E4B95A]"
          >
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E4B95A]/15 text-[#E4B95A]">
              <Mail size={20} />
            </div>
            <div>
              <div className="mb-1 text-xs font-bold uppercase tracking-wider text-white/50">
                {t.emailLabel}
              </div>
              <div className="truncate text-xl font-bold text-white group-hover:text-[#E4B95A] transition-colors">
                {t.emailAddress}
              </div>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-8 sm:p-10 space-y-8 lg:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="ohh-serif text-2xl font-light text-white">
                  {t.officeTitle}
                </h2>
                <p className="mt-1 text-xs text-white/60">{t.officeSubtitle}</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E4B95A]/15 text-[#E4B95A]">
                <Building2 size={20} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4B95A]/10 text-[#E4B95A]">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {t.officeLocation}
                  </h3>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 block text-sm leading-relaxed text-white/75 hover:text-[#E4B95A] transition-colors"
                  >
                    {site.addressStreet}
                    <br />
                    {site.addressCity}, {site.addressState} {site.addressZip}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4B95A]/10 text-[#E4B95A]">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {t.adminHours}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    {t.hoursText}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[#E4B95A]">
                    {t.appointmentOnly}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white/50">
                {t.communitiesServed}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {FEATURED_CITIES.map((city) => {
                  const href = cityPageHref(city);
                  const chip =
                    "inline-block rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white";
                  return (
                    <li key={city}>
                      {href ? (
                        <Link
                          href={href}
                          className={`${chip} transition-colors hover:border-[#E4B95A] hover:text-[#E4B95A]`}
                        >
                          {city}
                        </Link>
                      ) : (
                        <span className={chip}>{city}</span>
                      )}
                    </li>
                  );
                })}
              </ul>

              <Link
                href={SERVICE_AREA_PATH}
                className="group mt-5 inline-flex items-center gap-2 rounded-full border border-[#E4B95A] bg-[#E4B95A] px-5 py-2.5 text-sm font-bold text-[#07162C] transition-colors hover:bg-[#EDC878]"
              >
                <span>{t.seeAllCounties}</span>
              </Link>

              <ZipConfirmation tone="dark" className="mt-4" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/5 p-8">
            <div>
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E4B95A]/15 text-[#E4B95A]">
                <UserCheck size={20} />
              </div>
              <h3 className="ohh-serif text-2xl font-light text-white">
                {t.teamTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {t.teamDesc}
              </p>
            </div>

            <Link
              href="/careers/cna-home-health-aide-application"
              className="group mt-8 flex w-full items-center justify-between rounded-full border border-[#E4B95A] bg-[#E4B95A] px-6 py-3.5 text-sm font-bold text-[#07162C] transition-colors hover:bg-[#EDC878]"
            >
              <span>{t.applyBtn}</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
