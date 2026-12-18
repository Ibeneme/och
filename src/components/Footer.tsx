"use client";

import Link from "@/src/components/LocaleLink";
import {
  HeartHandshake,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";
import footerContent from "@/src/locales/footer/footer.json";
import {
  CITY_PAGE_SLUGS,
  COUNTY_COUNT,
  SERVICE_AREA_PATH,
  cityNameFromSlug,
  cityPagePath,
} from "@/src/constants/serviceArea";

const wrap = "relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12";

interface FooterLinkItem {
  href: string;
  label: string;
}

interface FooterCmsData extends Record<string, unknown> {
  bannerTitle: string;
  bannerSubtitle: string;
  requestConsultation: string;
  spanishCallback: string;
  privacyBannerLinkText: string;
  colNavigation: string;
  colSkilled: string;
  colAttendant: string;
  colSpecialties: string;
  colAbout: string;
  colResources: string;
  colOfficeInfo: string;
  areasHeading: string;
  allCountiesLabel: string;
  officePhoneLabel: string;
  officePhoneLines: string[];
  officeLocationLabel: string;
  officeHoursLabel: string;
  officeHoursNote: string;
  officeCoverageLabel: string;
  officeCoverageLines: string;
  officeDirectionsLink: string;
  copyright: string;
  licenseLine: string;
  operatedBy: string;
  navLinks: FooterLinkItem[];
  skilledLinks: FooterLinkItem[];
  attendantLinks: FooterLinkItem[];
  specialtyLinks: FooterLinkItem[];
  aboutLinks: FooterLinkItem[];
  resourceLinks: FooterLinkItem[];
  legalLinks: FooterLinkItem[];
}

function buildFallbackFooter(lang: "en" | "es"): FooterCmsData {
  return {
    bannerTitle: footerContent.banner.title[lang],
    bannerSubtitle: footerContent.banner.subtitle[lang],
    requestConsultation: footerContent.buttons.requestConsultation[lang],
    spanishCallback: footerContent.banner.spanishCallback[lang],
    privacyBannerLinkText:
      lang === "es"
        ? "Ver Aviso de Prácticas de Privacidad"
        : "View Notice of Privacy Practices",
    colNavigation: footerContent.columns.navigation[lang],
    colSkilled: lang === "es" ? "Atención Especializada" : "Skilled Care",
    colAttendant:
      lang === "es"
        ? "Cuidado Personal y de Asistencia"
        : "Attendant & Personal Care",
    colSpecialties: lang === "es" ? "Especialidades" : "Specialties",
    colAbout: lang === "es" ? "Nosotros" : "About Us",
    colResources: lang === "es" ? "Recursos y Apoyo" : "Resources",
    colOfficeInfo: footerContent.columns.officeInfo[lang],
    areasHeading: lang === "es" ? "Áreas que atendemos" : "Areas we serve",
    allCountiesLabel:
      lang === "es"
        ? `Los ${COUNTY_COUNT} condados`
        : `All ${COUNTY_COUNT} counties`,
    officePhoneLabel: footerContent.office.phoneLabel[lang],
    officePhoneLines: footerContent.office.phoneLines[lang],
    officeLocationLabel: footerContent.office.locationLabel[lang],
    officeHoursLabel: footerContent.office.hoursLabel[lang],
    officeHoursNote: footerContent.office.hoursNote[lang],
    officeCoverageLabel: footerContent.office.coverageLabel[lang],
    officeCoverageLines: footerContent.office.coverageLines[lang],
    officeDirectionsLink: footerContent.office.directionsLink[lang],
    copyright: footerContent.legal.copyright[lang],
    licenseLine:
      lang === "es"
        ? "Licenciado por la Comisión de Salud y Servicios Humanos de Texas · Certificado por Medicare"
        : "Licensed by the Texas Health and Human Services Commission · Medicare-certified",
    operatedBy: footerContent.legal.operatedBy[lang],
    navLinks: footerContent.navLinks.map((l) => ({
      href: l.href,
      label: l.label[lang],
    })),
    skilledLinks: [
      { href: "/services/skilled-nursing", label: lang === "es" ? "Enfermería Especializada" : "Skilled Nursing" },
      { href: "/services/physical-therapy", label: lang === "es" ? "Fisioterapia" : "Physical Therapy" },
      { href: "/services/occupational-therapy", label: lang === "es" ? "Terapia Ocupacional" : "Occupational Therapy" },
      { href: "/services/speech-therapy", label: lang === "es" ? "Terapia del Habla" : "Speech Therapy" },
      { href: "/services/medical-social-services", label: lang === "es" ? "Servicios Sociales Médicos" : "Medical Social Services" },
      { href: "/services/home-health-aide", label: lang === "es" ? "Asistente de Salud en el Hogar" : "Home Health Aide" },
    ],
    attendantLinks: [
      { href: "/services/get-paid-to-care-for-a-loved-one", label: lang === "es" ? "Reciba un pago por cuidar a un ser querido" : "Get Paid to Care for a Loved One" },
      { href: "/services/personal-attendant-services", label: lang === "es" ? "Servicios de Asistencia Personal" : "Personal Attendant Services" },
      { href: "/services/companion-care", label: lang === "es" ? "Cuidado de Acompañamiento" : "Companion Care" },
      { href: "/services/respite-care", label: lang === "es" ? "Cuidado de Relevo" : "Respite Care" },
      { href: "/services/daily-lifestyle-support", label: lang === "es" ? "Apoyo Diario" : "Daily Lifestyle Support" },
      { href: "/services/pediatric-services", label: lang === "es" ? "Cuidado Pediátrico en el Hogar" : "Pediatric Home Care" },
      { href: "/services/adults-with-disabilities", label: lang === "es" ? "Cuidado para adultos con discapacidades" : "Adults with Disabilities Care" },
    ],
    specialtyLinks: [
      { href: "/services/wound-care", label: lang === "es" ? "Cuidado de heridas" : "Wound care" },
      { href: "/services/chronic-disease-management", label: lang === "es" ? "Enfermedades crónicas" : "Chronic disease care" },
      { href: "/services/medication-management", label: lang === "es" ? "Gestión de medicamentos" : "Medication management" },
      { href: "/services/post-surgical-care", label: lang === "es" ? "Cuidado post-quirúrgico" : "Post-surgical care" },
      { href: "/services/fall-prevention", label: lang === "es" ? "Prevención de caídas" : "Fall prevention" },
      { href: "/services/veteran-care", label: lang === "es" ? "Cuidado para veteranos" : "Veteran care" },
    ],
    aboutLinks: [
      { href: "/about-us", label: lang === "es" ? "Sobre nuestra agencia" : "About our agency" },
      { href: "/about-us/leadership", label: lang === "es" ? "Equipo de liderazgo" : "Leadership team" },
      { href: "/who-we-serve", label: lang === "es" ? "A quién servimos" : "Who we serve" },
      { href: "/service-area", label: lang === "es" ? "Área de servicio" : "Service area" },
      { href: "/careers", label: lang === "es" ? "Empleos y contrataciones" : "Careers & hiring" },
      { href: "/careers/cna-home-health-aide-application", label: lang === "es" ? "Solicitud CNA / Asistente" : "CNA / Home Health Aide Application" },
    ],
    resourceLinks: [
      { href: "/employee-resources/evv", label: lang === "es" ? "Ayuda con EVV" : "EVV Clock-In Help" },
      { href: "/resources", label: lang === "es" ? "Recursos para Clientes" : "Client & Family Resources" },
      { href: "/employee-resources", label: lang === "es" ? "Recursos para Empleados" : "Employee Resources" },
      { href: "/contact", label: lang === "es" ? "Contáctenos" : "Contact us" },
      { href: "/referrals", label: lang === "es" ? "Referir a un paciente" : "Refer a patient" },
    ],
    legalLinks: [
      { href: "/notice-of-privacy-practices", label: lang === "es" ? "Aviso de prácticas de privacidad" : "Notice of Privacy Practices" },
      { href: "/privacy-policy", label: lang === "es" ? "Política de privacidad" : "Privacy Policy" },
      { href: "/terms-of-service", label: lang === "es" ? "Términos de servicio" : "Terms of Service" },
      { href: "/accessibility", label: lang === "es" ? "Accesibilidad" : "Accessibility" },
      { href: "/nondiscrimination", label: lang === "es" ? "No discriminación" : "Nondiscrimination" },
    ],
  };
}

const FALLBACK_FOOTER = {
  en: buildFallbackFooter("en"),
  es: buildFallbackFooter("es"),
};

const FooterLinkColumn = ({
  title,
  links,
}: {
  title: string;
  links: FooterLinkItem[];
}) => (
  <div className="min-w-0">
    <h4 className="mb-4 break-words text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4B95A]/90 sm:mb-5">
      {title}
    </h4>
    <ul className="space-y-2.5 sm:space-y-3">
      {(links || []).map((link, idx) => (
        <li key={`${link.href}-${idx}`} className="min-w-0">
          <Link
            href={link.href}
            className="group inline-flex max-w-full items-center gap-1.5 py-0.5 text-[14px] text-white/65 transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B95A] sm:text-[13.5px]"
          >
            <span className="relative min-w-0 break-words">
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#E4B95A] transition-all duration-300 group-hover:w-full" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  const { language } = useLanguage();
  const site = useSiteIdentity();
  const { data: f, visible, sectionKey } = useCmsSection<FooterCmsData>(
    "global-footer",
    "footer",
    FALLBACK_FOOTER
  );

  if (!visible) return null;

  const infoItems = [
    {
      icon: Phone,
      label: f.officePhoneLabel,
      lines: f.officePhoneLines,
      accent: "",
    },
    {
      icon: MapPin,
      label: f.officeLocationLabel,
      lines: [
        site.addressStreet,
        `${site.addressCity}, ${site.addressState} ${site.addressZip}`,
      ],
      accent: site.addressNote,
    },
    {
      icon: Clock,
      label: f.officeHoursLabel,
      lines: [site.hours],
      accent: f.officeHoursNote,
    },
    {
      icon: ShieldCheck,
      label: f.officeCoverageLabel,
      lines: [f.officeCoverageLines],
      accent: "",
    },
  ];

  return (
    <footer
      data-cms-section={sectionKey}
      className="relative w-full overflow-hidden border-t border-[#102B4E] bg-[#07162C] text-white"
    >
      <svg
        className="pointer-events-none absolute left-0 top-0 h-16 w-full opacity-[0.08] sm:h-24"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,60 C150,10 300,90 450,50 C600,10 750,90 900,45 C1000,15 1100,55 1200,30"
          fill="none"
          stroke="#E4B95A"
          strokeWidth="2"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
      </svg>

      {/* ===== Call-to-action banner ===== */}
      <div
        className={`${wrap} flex flex-col gap-6 border-b border-white/10 pb-10 pt-10 sm:gap-8 sm:pb-12 sm:pt-14 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="min-w-0 max-w-xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E4B95A]">
            {f.bannerTitle}
          </p>
          <h3 className="text-balance break-words text-xl font-semibold leading-snug text-white sm:text-2xl md:text-3xl">
            {f.bannerSubtitle}
          </h3>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto lg:shrink-0">
          <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:flex-nowrap">
            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto sm:px-6"
            >
              <Phone size={16} className="shrink-0 text-[#E4B95A]" />
              <span className="whitespace-nowrap">{site.phone}</span>
            </a>
            <Link
              href="/request-care"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-5 py-3.5 text-center text-sm font-bold text-[#07162C] transition-colors hover:bg-[#D9A93F] sm:w-auto sm:px-6"
            >
              <HeartHandshake size={16} className="shrink-0" />
              <span className="min-w-0">{f.requestConsultation}</span>
            </Link>
          </div>
          <p className="text-sm leading-relaxed text-white/75 lg:max-w-md">
            {f.spanishCallback}
          </p>
        </div>
      </div>

      {/* ===== Notice of Privacy Practices banner ===== */}
      <div
        className={`${wrap} border-b border-white/10 py-5 text-center sm:text-left`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/notice-of-privacy-practices"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E4B95A] underline underline-offset-4 hover:text-white"
          >
            {f.privacyBannerLinkText}
            <ArrowUpRight size={14} className="shrink-0" />
          </Link>
        </div>
      </div>

      {/* ===== Link columns + office info ===== */}
      <div
        className={`${wrap} grid grid-cols-1 gap-x-6 gap-y-10 py-12 sm:grid-cols-2 sm:gap-y-12 sm:py-16 lg:grid-cols-3 xl:grid-cols-6`}
      >
        <div className="min-w-0">
          <FooterLinkColumn title={f.colNavigation} links={f.navLinks} />
        </div>

        <div className="min-w-0">
          <FooterLinkColumn title={f.colSkilled} links={f.skilledLinks} />
        </div>

        <div className="min-w-0">
          <FooterLinkColumn title={f.colAttendant} links={f.attendantLinks} />
        </div>

        <div className="min-w-0">
          <FooterLinkColumn title={f.colSpecialties} links={f.specialtyLinks} />
        </div>

        <div className="min-w-0">
          <FooterLinkColumn title={f.colAbout} links={f.aboutLinks} />
          <div className="mt-8">
            <FooterLinkColumn title={f.colResources} links={f.resourceLinks} />
          </div>
        </div>

        <div className="min-w-0">
          <h4 className="mb-4 break-words text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4B95A]/90 sm:mb-5">
            {f.colOfficeInfo}
          </h4>
          <div className="mb-6 space-y-4">
            {infoItems.map(({ icon: Icon, label, lines, accent }) => (
              <div key={label} className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5">
                  <Icon size={14} className="text-[#E4B95A]" />
                </div>
                <div className="min-w-0">
                  <p className="break-words text-[11px] font-semibold uppercase tracking-wider text-white/50">
                    {label}
                  </p>
                  {lines.map((line) => (
                    <p
                      key={line}
                      className="break-words text-[13.5px] leading-snug text-white/80"
                    >
                      {line}
                    </p>
                  ))}
                  {accent ? (
                    <p className="mt-0.5 break-words text-[12px] font-medium text-[#E4B95A]">
                      {accent}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white transition-colors hover:text-[#E4B95A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B95A]"
          >
            {f.officeDirectionsLink}
            <ArrowUpRight size={14} className="shrink-0" />
          </Link>
        </div>
      </div>

      {/* ===== Areas we serve ===== */}
      <div className={`${wrap} border-t border-white/10 py-8`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-10">
          <h4 className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4B95A]/90 lg:w-40 lg:pt-1.5">
            {f.areasHeading}
          </h4>
          <ul className="flex min-w-0 flex-1 flex-wrap gap-x-5 gap-y-2">
            {CITY_PAGE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={cityPagePath(slug)}
                  className="py-0.5 text-[13.5px] text-white/65 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B95A]"
                >
                  {cityNameFromSlug(slug)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={SERVICE_AREA_PATH}
                className="inline-flex items-center gap-1 py-0.5 text-[13.5px] font-semibold text-[#E4B95A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B95A]"
              >
                {f.allCountiesLabel}
                <ArrowUpRight size={13} className="shrink-0" />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* ===== Wordmark ===== */}
      <div className={`${wrap} overflow-hidden pb-8 sm:pb-10`}>
        <h2 className="select-none text-balance break-words text-[clamp(2.25rem,9.5vw,8rem)] font-bold leading-[0.95] tracking-tighter text-white [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1px_rgba(255,255,255,0.95)] lg:[-webkit-text-fill-color:white] lg:[-webkit-text-stroke:0]">
          {site.name}
        </h2>
      </div>

      {/* ===== Legal bar ===== */}
      <div className="relative border-t border-white/10">
        <div className={`${wrap} space-y-6 py-8`}>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-medium text-white">
            <span lang="en">Free language assistance available</span>
            <span className="hidden text-white/50 md:inline" aria-hidden="true">
              ·
            </span>
            <span lang="es">Asistencia lingüística gratuita disponible</span>
            <span className="hidden text-white/50 md:inline" aria-hidden="true">
              ·
            </span>
            <a
              href={`tel:${site.phoneTel}`}
              className="whitespace-nowrap underline underline-offset-4 hover:text-[#E4B95A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B95A]"
            >
              {site.phone}
            </a>
          </p>

          <nav aria-label={language === "es" ? "Información legal" : "Legal"}>
            <ul className="grid grid-cols-1 gap-x-7 gap-y-3 text-[15px] min-[420px]:grid-cols-2 md:flex md:flex-wrap">
              {(f.legalLinks || []).map((l, i) => (
                <li key={l.href} className="min-w-0">
                  <Link
                    href={l.href}
                    className={`break-words underline decoration-white/40 underline-offset-4 hover:text-[#E4B95A] hover:decoration-[#E4B95A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4B95A] ${
                      i === 0
                        ? "font-semibold text-white"
                        : "font-medium text-white/90"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-1.5 break-words border-t border-white/10 pt-6 text-sm leading-relaxed text-white/80">
            <p>{f.copyright}</p>
            <p>{f.licenseLine}</p>
            <p>{f.operatedBy}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
