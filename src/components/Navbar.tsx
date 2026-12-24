"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, HeartHandshake, Menu, Phone, X } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import TextSizeToggle from "@/src/components/TextSizeToggle";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";
import { stripLocale, switchLocalePath } from "@/src/i18n/config";
import {
  CITY_PAGE_SLUGS,
  SERVICE_AREA_PATH,
  cityNameFromSlug,
  cityPagePath,
  countyOfCity,
} from "@/src/constants/serviceArea";

interface MenuLink {
  href: string;
  label: string;
  desc?: string;
}

/** Round yellow mark and name, used in the header and the footer. */
export function Logo() {
  return (
    <Link href="/" className="logo">
      <span aria-hidden>
        <HeartHandshake size={30} />
      </span>
      <b>
        One Community<small>Home Health</small>
      </b>
    </Link>
  );
}

function MenuLinks({ title, links }: { title?: string; links: MenuLink[] }) {
  return (
    <div>
      {title && <p className="menu-title">{title}</p>}
      <ul className="menu-links">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>
              <b>{l.label}</b>
              {l.desc && <small>{l.desc}</small>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Links to this same page in the site's other languages. */
function LanguageLinks({ className }: { className: string }) {
  const { locale, languages } = useLanguage();
  const pathname = usePathname();
  return languages
    .filter((l) => l.code !== locale)
    .map((l) => (
      <a
        key={l.code}
        href={switchLocalePath(pathname || "/", l.code)}
        lang={l.htmlLang}
        hrefLang={l.htmlLang}
        className={className}
      >
        <Globe size={22} aria-hidden />
        {l.name}
      </a>
    ));
}

const DEFAULT_NAV_COPY = {
  en: {
    home: "Home",
    services: "Services",
    about: "About",
    insurance: "Insurance & payment",
    serviceArea: "Service area",
    areaAll: "View all counties & cities",
    countySuffix: "County",
    resources: "Resources",
    requestCare: "Request care",
    clinicalDisciplines: "Skilled care",
    attendantCare: "Attendant & personal care",
    specialties: "Specialties",
    menu: "Menu",
    close: "Close",
    largerText: "Larger text",
    call: "Call",
  },
  es: {
    home: "Inicio",
    services: "Servicios",
    about: "Nosotros",
    insurance: "Seguros y pagos",
    serviceArea: "Área de servicio",
    areaAll: "Ver todos los condados y ciudades",
    countySuffix: "Condado",
    resources: "Recursos",
    requestCare: "Solicitar atención",
    clinicalDisciplines: "Atención especializada",
    attendantCare: "Cuidado personal y de asistencia",
    specialties: "Especialidades",
    menu: "Menú",
    close: "Cerrar",
    largerText: "Texto más grande",
    call: "Llamar",
  },
};

export default function Navbar() {
  const { language } = useLanguage();
  const site = useSiteIdentity();
  const pathname = usePathname();
  const page = stripLocale(pathname || "/");
  // On phones and tablets the whole menu folds away; each group opens on its own.
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close everything when the visitor goes to another page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setOpenGroup(null);
  }

  // Keep the page behind the open phone menu from scrolling.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1081px)");
    const onResize = () => {
      if (wide.matches) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const opened = headerRef.current?.querySelector<HTMLButtonElement>(
        '.menu-top[aria-expanded="true"]'
      );
      if (opened) opened.focus();
      else if (toggleRef.current?.getAttribute("aria-expanded") === "true")
        toggleRef.current.focus();
      setOpenGroup(null);
      setMenuOpen(false);
    };
    // On wide screens an open group closes when the visitor clicks or tabs elsewhere.
    const onLeave = (e: Event) => {
      if (wide.matches && !headerRef.current?.contains(e.target as Node))
        setOpenGroup(null);
    };
    wide.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      wide.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, []);

  const { data: t } = useCmsSection("global-navbar", "navbar", DEFAULT_NAV_COPY);

  const skilledServices = [
    {
      href: "/services/skilled-nursing",
      label: language === "en" ? "Skilled Nursing" : "Enfermería Especializada",
    },
    {
      href: "/services/physical-therapy",
      label: language === "en" ? "Physical Therapy" : "Fisioterapia",
    },
    {
      href: "/services/occupational-therapy",
      label: language === "en" ? "Occupational Therapy" : "Terapia Ocupacional",
    },
    {
      href: "/services/speech-therapy",
      label: language === "en" ? "Speech Therapy" : "Terapia del Habla",
    },
    {
      href: "/services/medical-social-services",
      label:
        language === "en"
          ? "Medical Social Services"
          : "Servicios Sociales Médicos",
    },
    {
      href: "/services/home-health-aide",
      label:
        language === "en"
          ? "Home Health Aide"
          : "Asistente de Salud en el Hogar",
    },
  ];

  const personalAttendantServices = [
    {
      href: "/services/get-paid-to-care-for-a-loved-one",
      label:
        language === "en"
          ? "Get Paid to Care for a Loved One"
          : "Reciba un pago por cuidar a un ser querido",
    },
    {
      href: "/services/personal-attendant-services",
      label:
        language === "en"
          ? "Personal Attendant Services"
          : "Servicios de Asistencia Personal",
    },
    {
      href: "/services/companion-care",
      label: language === "en" ? "Companion Care" : "Cuidado de Acompañamiento",
    },
    {
      href: "/services/respite-care",
      label: language === "en" ? "Respite Care" : "Cuidado de Relevo",
    },
    {
      href: "/services/daily-lifestyle-support",
      label: language === "en" ? "Daily Lifestyle Support" : "Apoyo Diario",
    },
    {
      href: "/services/pediatric-services",
      label:
        language === "en"
          ? "Pediatric Home Care"
          : "Cuidado Pediátrico en el Hogar",
    },
    {
      href: "/services/adults-with-disabilities",
      label:
        language === "en"
          ? "Adults with Disabilities Care"
          : "Cuidado para Adultos con Discapacidades",
    },
  ];

  const specialtyServices = [
    {
      href: "/services/wound-care",
      label: language === "en" ? "Wound care" : "Cuidado de heridas",
    },
    {
      href: "/services/chronic-disease-management",
      label:
        language === "en" ? "Chronic disease care" : "Enfermedades crónicas",
    },
    {
      href: "/services/medication-management",
      label:
        language === "en" ? "Medication management" : "Gestión de medicamentos",
    },
    {
      href: "/services/post-surgical-care",
      label:
        language === "en" ? "Post-surgical care" : "Cuidado post-quirúrgico",
    },
    {
      href: "/services/fall-prevention",
      label: language === "en" ? "Fall prevention" : "Prevención de caídas",
    },
    {
      href: "/services/veteran-care",
      label: language === "en" ? "Veteran care" : "Cuidado para veteranos",
    },
  ];

  const cityLinks = CITY_PAGE_SLUGS.map((slug) => {
    const name = cityNameFromSlug(slug);
    return {
      href: cityPagePath(slug),
      label: name,
      county: countyOfCity(name).name,
    };
  });

  const aboutLinks = [
    {
      href: "/about-us",
      label: language === "en" ? "About our agency" : "Sobre nuestra agencia",
      desc:
        language === "en"
          ? "Our mission, vision, and values"
          : "Nuestra misión, visión y valores",
    },
    {
      href: "/about-us/leadership",
      label: language === "en" ? "Leadership team" : "Equipo de liderazgo",
      desc:
        language === "en"
          ? "Meet our executive leadership"
          : "Conozca a nuestro equipo ejecutivo",
    },
    {
      href: "/who-we-serve",
      label: language === "en" ? "Who we serve" : "A quién servimos",
      desc:
        language === "en"
          ? "Seniors and the families we support"
          : "Personas mayores y familias",
    },
    {
      href: "/careers",
      label:
        language === "en" ? "Careers & hiring" : "Empleos y contrataciones",
      desc:
        language === "en"
          ? "Join our team of care professionals"
          : "Únase a nuestro equipo profesional",
    },
    {
      href: "/careers/cna-home-health-aide-application",
      label:
        language === "en"
          ? "CNA / Home Health Aide Application"
          : "Solicitud CNA / Asistente",
      desc:
        language === "en"
          ? "Apply to join our home health aide program"
          : "Aplique a nuestro programa",
    },
  ];

  const resourceLinks = [
    {
      href: "/employee-resources/evv",
      label: language === "en" ? "EVV Clock-In Help" : "Ayuda con EVV",
      desc:
        language === "en"
          ? "Troubleshooting and how-to for app, FOB, and phone"
          : "Guía de uso para app, FOB y llamadas",
    },
    {
      href: "/resources",
      label:
        language === "en"
          ? "Client & Family Resources"
          : "Recursos para Clientes",
      desc:
        language === "en"
          ? "Educational guides, FAQs, and forms for clients"
          : "Guías, preguntas frecuentes y formularios",
    },
    {
      href: "/employee-resources",
      label:
        language === "en" ? "Employee Resources" : "Recursos para Empleados",
      desc:
        language === "en"
          ? "Handbook, HR/payroll support, EVV, and reporting instructions"
          : "Manual, soporte de recursos humanos y más",
    },
    {
      href: "/contact",
      label: language === "en" ? "Contact us" : "Contáctenos",
      desc:
        language === "en"
          ? "Get in touch or schedule a consultation"
          : "Póngase en contacto o programe una consulta",
    },
    {
      href: "/referrals",
      label: language === "en" ? "Refer a patient" : "Referir a un paciente",
      desc:
        language === "en"
          ? "Start a referral for someone in your care"
          : "Inicie una referencia",
    },
  ];

  const topLink = (href: string, label: string) => (
    <li>
      <Link
        href={href}
        className="menu-top"
        aria-current={page === href ? "page" : undefined}
      >
        {label}
      </Link>
    </li>
  );

  const group = (id: string, label: string, children: ReactNode) => (
    <li>
      <button
        type="button"
        className="menu-top"
        aria-expanded={openGroup === id}
        aria-controls={`menu-${id}`}
        onClick={() => setOpenGroup(openGroup === id ? null : id)}
      >
        {label}
        <ChevronDown size={22} aria-hidden />
      </button>
      <div id={`menu-${id}`} className="menu-panel" hidden={openGroup !== id}>
        <div className="wrap">{children}</div>
      </div>
    </li>
  );

  const wideList = (links: MenuLink[]) => (
    <ul className="menu-links menu-links-3">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href}>
            <b>{l.label}</b>
            {l.desc && <small>{l.desc}</small>}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <header
        ref={headerRef}
        className="site-header"
        data-cms-section="global-navbar.navbar"
      >
        <div className="wrap bar">
          <Logo />
          <div className="tools">
            <TextSizeToggle label={t.largerText} />
            <LanguageLinks className="tool" />
            <a href={`tel:${site.intakePhoneTel}`} className="btn btn-blue">
              <Phone size={22} aria-hidden />
              {site.intakePhone}
            </a>
            <Link href="/request-care" className="btn btn-sun">
              {t.requestCare}
            </Link>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="btn btn-line menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
            {menuOpen ? t.close : t.menu}
          </button>
        </div>

        <nav
          id="site-menu"
          className={`menu ${menuOpen ? "open" : ""}`}
          aria-label={language === "es" ? "Menú principal" : "Main"}
        >
          <ul className="wrap">
            {topLink("/", t.home)}
            {group(
              "services",
              t.services,
              <div className="menu-cols">
                <MenuLinks title={t.clinicalDisciplines} links={skilledServices} />
                <MenuLinks title={t.attendantCare} links={personalAttendantServices} />
                <MenuLinks title={t.specialties} links={specialtyServices} />
              </div>
            )}
            {group("about", t.about, wideList(aboutLinks))}
            {group(
              "area",
              t.serviceArea,
              wideList([
                { href: SERVICE_AREA_PATH, label: t.areaAll },
                ...cityLinks.map((c) => ({
                  href: c.href,
                  label: c.label,
                  desc:
                    language === "es"
                      ? `${t.countySuffix} de ${c.county}`
                      : `${c.county} ${t.countySuffix}`,
                })),
              ])
            )}
            {topLink("/insurance-payment-options", t.insurance)}
            {group("resources", t.resources, wideList(resourceLinks))}
            <li className="only-small">
              <TextSizeToggle label={t.largerText} />
            </li>
            <li className="only-small">
              <LanguageLinks className="tool" />
            </li>
          </ul>
        </nav>
      </header>

      {/* Call and Request Care stay in reach on phones and tablets. */}
      <nav
        className="dock"
        aria-label={`${t.call} / ${t.requestCare}`}
        data-cms-section="global-navbar.navbar"
      >
        <a href={`tel:${site.intakePhoneTel}`} className="btn btn-blue">
          <Phone size={22} aria-hidden />
          {t.call}
        </a>
        <Link href="/request-care" className="btn btn-sun">
          {t.requestCare}
        </Link>
      </nav>
    </>
  );
}
