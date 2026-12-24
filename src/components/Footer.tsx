"use client";

import { Phone } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import { Logo } from "@/src/components/Navbar";
import { Button, CallButton } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";
import footerContent from "@/src/locales/footer/footer.json";
import {
  CITY_PAGE_SLUGS,
  COUNTIES,
  COUNTY_COUNT,
  SERVICE_AREA_PATH,
  cityNameFromSlug,
  cityPagePath,
  countyLabel,
  countyPath,
} from "@/src/constants/serviceArea";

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

function LinkColumn({ title, links }: { title: string; links: FooterLinkItem[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {(links || []).map((l, i) => (
          <li key={`${l.href}-${i}`}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { language } = useLanguage();
  const site = useSiteIdentity();
  const { data: f, visible, sectionKey } = useCmsSection<FooterCmsData>(
    "global-footer",
    "footer",
    FALLBACK_FOOTER
  );

  if (!visible) return null;

  return (
    <footer data-cms-section={sectionKey} className="site-footer">
      <div className="wrap">
        <div className="foot-ask">
          <div>
            <h2>{f.bannerSubtitle}</h2>
            <p>{f.spanishCallback}</p>
          </div>
          <div className="acts">
            <Button href="/request-care" kind="sun">
              {f.requestConsultation}
            </Button>
            <CallButton href={`tel:${site.phoneTel}`}>{site.phone}</CallButton>
          </div>
        </div>

        <div className="foot-cols">
          <LinkColumn title={f.colSkilled} links={f.skilledLinks} />
          <LinkColumn title={f.colAttendant} links={f.attendantLinks} />
          <LinkColumn title={f.colSpecialties} links={f.specialtyLinks} />
          <LinkColumn title={f.colAbout} links={f.aboutLinks} />
          <LinkColumn title={f.colResources} links={f.resourceLinks} />

          <div className="foot-office">
            <h3>{f.colOfficeInfo}</h3>
            <p>
              <b>{f.officePhoneLabel}</b>
              {(f.officePhoneLines || []).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p>
              <b>{f.officeHoursLabel}</b>
              <span className="block">{site.hours}</span>
              {f.officeHoursNote && <span className="block">{f.officeHoursNote}</span>}
            </p>
          </div>
          <div className="foot-office">
            <h3>{f.officeLocationLabel}</h3>
            <p>
              {site.addressStreet}
              <br />
              {site.addressCity}, {site.addressState} {site.addressZip}
              <span className="block">{site.addressNote}</span>
            </p>
            <p>
              <Link href="/contact">{f.officeDirectionsLink}</Link>
            </p>
          </div>
          <div className="foot-office">
            <h3>{f.officeCoverageLabel}</h3>
            <p>{f.officeCoverageLines}</p>
            <ul>
              {COUNTIES.map((c) => (
                <li key={c.key}>
                  <Link href={countyPath(c.key)}>{countyLabel(c.name, language)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-row">
          <h3>{f.areasHeading}</h3>
          <ul>
            {CITY_PAGE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link href={cityPagePath(slug)}>{cityNameFromSlug(slug)}</Link>
              </li>
            ))}
            <li>
              <Link href={SERVICE_AREA_PATH}>{f.allCountiesLabel}</Link>
            </li>
          </ul>
        </div>

        <div className="foot-row foot-legal">
          <Logo />
          <p>
            <b>
              <span lang="en">Free language assistance available</span>
              <br />
              <span lang="es">Asistencia lingüística gratuita disponible</span>
            </b>
            <br />
            <a href={`tel:${site.phoneTel}`} className="inline-flex items-center gap-2">
              <Phone size={20} aria-hidden />
              {site.phone}
            </a>
          </p>
          <nav aria-label={language === "es" ? "Información legal" : "Legal"}>
            <ul>
              <li>
                <Link href="/notice-of-privacy-practices">
                  <b>{f.privacyBannerLinkText}</b>
                </Link>
              </li>
              {(f.legalLinks || [])
                .filter((l) => l.href !== "/notice-of-privacy-practices")
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
            </ul>
          </nav>
          <div>
            <p>{f.copyright}</p>
            <p>{f.licenseLine}</p>
            <p>{f.operatedBy}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
