"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "@/src/components/LocaleLink";
import {
  ChevronDown,
  Menu,
  X,
  HeartHandshake,
  Phone,
  Stethoscope,
  Heart,
  Users,
  Shield,
  Briefcase,
  Activity,
  ArrowRight,
  BookOpen,
  UserCheck,
  Globe,
  Home,
  CreditCard,
  Clock,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import ThemeToggle from "@/src/components/ThemeToggle";
import {
  CITY_PAGE_SLUGS,
  COUNTY_COUNT,
  SERVICE_AREA_PATH,
  cityNameFromSlug,
  cityPagePath,
  countyOfCity,
} from "@/src/constants/serviceArea";

/* Restyled to match Request Care layout:
   soft gray canvas #F4F4F2, pill badges, large light headings,
   rounded bento cards, flat style with 1px borders. */

const SteadyLine = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 170 20"
    className={className}
    aria-hidden="true"
    fill="none"
  >
    <path
      d="M0 10 H55 L62 10 L67 2 L74 18 L80 10 L86 10 L91 6 L96 10 H170"
      stroke="#E4B95A"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const desktopLink =
  "px-3 2xl:px-3.5 py-2 rounded-lg text-[13px] font-semibold text-[#07162C]/80 hover:text-[#07162C] hover:bg-[#07162C]/5 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07162C]/30";

const reveal =
  "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto transition-all duration-200";

export default function Navbar() {
  const { language, locale, languages, currentLanguage, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<
    string | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [headerH, setHeaderH] = useState(120);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Desktop dropdowns open on hover/focus (CSS). This flag force-closes them on Esc, scroll, or a click elsewhere.
  const [menusClosed, setMenusClosed] = useState(false);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const quietFocusRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderH(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Close the drawer whenever the route changes (back/forward, any link).
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMobileDropdown(null);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (mq.matches) {
        setMobileMenuOpen(false);
        setActiveMobileDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen((open) => {
          if (open) menuButtonRef.current?.focus();
          return false;
        });
        setLangOpen(false);
      }
    };
    mq.addEventListener("change", onChange);
    document.addEventListener("keydown", onKey);
    return () => {
      mq.removeEventListener("change", onChange);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const closeMenus = (refocusTrigger: boolean) => {
      const nav = desktopNavRef.current;
      const active = document.activeElement as HTMLElement | null;
      setMenusClosed(true);
      if (!nav || !active || !nav.contains(active)) return;
      const trigger = active
        .closest(".group")
        ?.querySelector<HTMLButtonElement>("[data-nav-trigger]");
      if (refocusTrigger && trigger) {
        quietFocusRef.current = true;
        trigger.focus();
      } else {
        active.blur();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenus(true);
    };
    const onScroll = () => closeMenus(false);
    const onDown = (e: PointerEvent) => {
      if (!desktopNavRef.current?.contains(e.target as Node)) closeMenus(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // A trigger the visitor points at, clicks, or tabs to opens its menu again.
  const reopenMenus = () => setMenusClosed(false);
  const onTriggerFocus = () => {
    if (quietFocusRef.current) {
      quietFocusRef.current = false;
      return;
    }
    setMenusClosed(false);
  };

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-lang-toggle]")) setLangOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [langOpen]);

  const toggleMobileDropdown = (name: string) => {
    setActiveMobileDropdown(activeMobileDropdown === name ? null : name);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveMobileDropdown(null);
  };

  const defaultNavCopy = {
    en: {
      banner:
        "JACOP Healthcare Services, Inc., doing business as One Community Home Health",
      referPatient: "Refer a patient",
      topCall: "Call",
      topCallExt: "· Ext. 1 for new clients & referrals",
      topCallExtShort: ", ext. 1",
      newPatients: "New clients & referrals:",
      newPatientsShort: "New clients:",
      mainOffice: "Main office:",
      mainOfficeShort: "Office:",
      home: "Home",
      services: "Services",
      about: "About",
      insurance: "Insurance & payment",
      serviceArea: "Service area",
      areaTag: "Where we serve",
      areaTitle: `Care across ${COUNTY_COUNT} North Texas counties`,
      areaDesc:
        "Find home health care in your city, or check that we cover your address.",
      areaAll: "View all counties & cities",
      areaAllShort: "All counties & cities",
      countySuffix: "County",
      resources: "Resources",
      requestCare: "Request care",
      evvHelp: "EVV Clock-In Help",
      inHomeCare: "In-home care",
      clinicalCareTitle: "Comprehensive care options",
      clinicalCareDesc:
        "Skilled clinical care and compassionate personal attendant services tailored for DFW families.",
      scheduleAssessment: "Schedule an assessment",
      clinicalDisciplines: "Skilled care",
      attendantCare: "Attendant & personal care",
      specialties: "Specialties",
      whoWeAre: "Who we are",
      getTeam: "Get to know our team",
      getTeamDesc:
        "Rooted in trust, led by clinicians who call this community home.",
      fullStory: "Our full story",
      support: "Support",
      guidesRes: "Guides & resources",
      guidesResDesc:
        "Forms, FAQs, and support for clients, families, and our care team.",
      browseAllRes: "Browse all resources",
      language: "Language",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    es: {
      banner:
        "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health",
      referPatient: "Referir a un paciente",
      topCall: "Llame al",
      topCallExt: "· Ext. 1 para clientes nuevos y referencias",
      topCallExtShort: ", ext. 1",
      newPatients: "Clientes nuevos y referencias:",
      newPatientsShort: "Clientes nuevos:",
      mainOffice: "Oficina principal:",
      mainOfficeShort: "Oficina:",
      home: "Inicio",
      services: "Servicios",
      about: "Nosotros",
      insurance: "Seguros y pagos",
      serviceArea: "Área de servicio",
      areaTag: "Dónde servimos",
      areaTitle: `Atención en ${COUNTY_COUNT} condados del norte de Texas`,
      areaDesc:
        "Encuentre atención médica en el hogar en su ciudad o confirme que cubrimos su dirección.",
      areaAll: "Ver todos los condados y ciudades",
      areaAllShort: "Todos los condados y ciudades",
      countySuffix: "Condado",
      resources: "Recursos",
      requestCare: "Solicitar atención",
      evvHelp: "Ayuda con EVV",
      inHomeCare: "Cuidado en casa",
      clinicalCareTitle: "Opciones integrales de atención",
      clinicalCareDesc:
        "Atención clínica especializada y servicios de asistencia personal adaptados para familias de DFW.",
      scheduleAssessment: "Programar una evaluación",
      clinicalDisciplines: "Atención especializada",
      attendantCare: "Cuidado personal y de asistencia",
      specialties: "Especialidades",
      whoWeAre: "Quiénes somos",
      getTeam: "Conozca a nuestro equipo",
      getTeamDesc:
        "Arraigados en la confianza, dirigidos por profesionales clínicos que llaman hogar a esta comunidad.",
      fullStory: "Nuestra historia completa",
      support: "Apoyo",
      guidesRes: "Guías y recursos",
      guidesResDesc:
        "Formularios, preguntas frecuentes y apoyo para clientes, familias y nuestro equipo de atención.",
      browseAllRes: "Ver todos los recursos",
      language: "Idioma",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
    },
  };
  const { data: t } = useCmsSection("global-navbar", "navbar", defaultNavCopy);

  const skilledServices = [
    {
      href: "/services/skilled-nursing",
      label: language === "en" ? "Skilled Nursing" : "Enfermería Especializada",
      desc:
        language === "en"
          ? "24/7 registered nursing care at home"
          : "Cuidado de enfermería 24/7 en casa",
    },
    {
      href: "/services/physical-therapy",
      label: language === "en" ? "Physical Therapy" : "Fisioterapia",
      desc:
        language === "en"
          ? "Rehabilitation and mobility recovery"
          : "Rehabilitación y recuperación de movilidad",
    },
    {
      href: "/services/occupational-therapy",
      label: language === "en" ? "Occupational Therapy" : "Terapia Ocupacional",
      desc:
        language === "en"
          ? "Daily living skills adaptation"
          : "Adaptación de habilidades de la vida diaria",
    },
    {
      href: "/services/speech-therapy",
      label: language === "en" ? "Speech Therapy" : "Terapia del Habla",
      desc:
        language === "en"
          ? "Speech and swallowing therapy"
          : "Terapia de lenguaje y deglución",
    },
    {
      href: "/services/medical-social-services",
      label:
        language === "en"
          ? "Medical Social Services"
          : "Servicios Sociales Médicos",
      desc:
        language === "en"
          ? "Counseling and community support"
          : "Asesoramiento y apoyo comunitario",
    },
    {
      href: "/services/home-health-aide",
      label:
        language === "en"
          ? "Home Health Aide"
          : "Asistente de Salud en el Hogar",
      desc:
        language === "en"
          ? "Personal care and daily assistance"
          : "Cuidado personal y asistencia diaria",
    },
  ];

  const personalAttendantServices = [
    {
      href: "/services/get-paid-to-care-for-a-loved-one",
      label:
        language === "en"
          ? "Get Paid to Care for a Loved One"
          : "Reciba un pago por cuidar a un ser querido",
      desc:
        language === "en"
          ? "Texas Medicaid family caregiver program"
          : "Programa de cuidadores familiares de Medicaid",
    },
    {
      href: "/services/personal-attendant-services",
      label:
        language === "en"
          ? "Personal Attendant Services"
          : "Servicios de Asistencia Personal",
      desc:
        language === "en"
          ? "Daily living and personal care support"
          : "Apoyo con actividades de la vida diaria",
    },
    {
      href: "/services/companion-care",
      label: language === "en" ? "Companion Care" : "Cuidado de Acompañamiento",
      desc:
        language === "en"
          ? "Friendly social connection and assistance"
          : "Conexión social y asistencia amigable",
    },
    {
      href: "/services/respite-care",
      label: language === "en" ? "Respite Care" : "Cuidado de Relevo",
      desc:
        language === "en"
          ? "Temporary relief for family caregivers"
          : "Alivio temporal para cuidadores familiares",
    },
    {
      href: "/services/daily-lifestyle-support",
      label: language === "en" ? "Daily Lifestyle Support" : "Apoyo Diario",
      desc:
        language === "en"
          ? "Assistance with routine household tasks"
          : "Asistencia con tareas domésticas rutinarias",
    },
    {
      href: "/services/pediatric-services",
      label:
        language === "en"
          ? "Pediatric Home Care"
          : "Cuidado Pediátrico en el Hogar",
      desc:
        language === "en"
          ? "Specialized pediatric nursing and respite care"
          : "Enfermería pediátrica y cuidado de relevo",
    },
    {
      href: "/services/adults-with-disabilities",
      label:
        language === "en"
          ? "Adults with Disabilities Care"
          : "Cuidado para Adultos con Discapacidades",
      desc:
        language === "en"
          ? "Personalized supportive care and independent living support"
          : "Cuidado de apoyo personalizado y vida independiente",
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
      icon: Heart,
      desc:
        language === "en"
          ? "Our mission, vision, and values"
          : "Nuestra misión, visión y valores",
    },
    {
      href: "/about-us/leadership",
      label: language === "en" ? "Leadership team" : "Equipo de liderazgo",
      icon: Users,
      desc:
        language === "en"
          ? "Meet our executive leadership"
          : "Conozca a nuestro equipo ejecutivo",
    },
    {
      href: "/who-we-serve",
      label: language === "en" ? "Who we serve" : "A quién servimos",
      icon: Shield,
      desc:
        language === "en"
          ? "Seniors and the families we support"
          : "Personas mayores y familias",
    },
    {
      href: "/careers",
      label:
        language === "en" ? "Careers & hiring" : "Empleos y contrataciones",
      icon: Briefcase,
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
      icon: UserCheck,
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
      icon: Clock,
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
      icon: BookOpen,
      desc:
        language === "en"
          ? "Educational guides, FAQs, and forms for clients"
          : "Guías, preguntas frecuentes y formularios",
    },
    {
      href: "/employee-resources",
      label:
        language === "en" ? "Employee Resources" : "Recursos para Empleados",
      icon: UserCheck,
      desc:
        language === "en"
          ? "Handbook, HR/payroll support, EVV, and reporting instructions"
          : "Manual, soporte de recursos humanos y más",
    },
    {
      href: "/contact",
      label: language === "en" ? "Contact us" : "Contáctenos",
      icon: Phone,
      desc:
        language === "en"
          ? "Get in touch or schedule a consultation"
          : "Póngase en contacto o programe una consulta",
    },
    {
      href: "/referrals",
      label: language === "en" ? "Refer a patient" : "Referir a un paciente",
      icon: HeartHandshake,
      desc:
        language === "en"
          ? "Start a referral for someone in your care"
          : "Inicie una referencia",
    },
  ];

  const LangToggle = () => (
    <div className="relative" data-lang-toggle>
      <button
        type="button"
        onClick={() => setLangOpen((v) => !v)}
        aria-label="Change language"
        aria-expanded={langOpen}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#07162C]/10 bg-white px-3 py-2 text-[13px] text-[#07162C] transition-all hover:border-[#07162C]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07162C]/30"
      >
        <Globe size={14} className="shrink-0 opacity-70" />
        <span className="font-semibold tracking-wide">
          {currentLanguage.short}
        </span>
        <span className="text-[14px] leading-none" aria-hidden>
          {currentLanguage.flag}
        </span>
        <ChevronDown
          size={12}
          className={`opacity-50 transition-transform duration-200 ${
            langOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {langOpen && (
        <div className="absolute right-0 top-full z-[70] mt-1.5 min-w-[155px] max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[#07162C]/10 bg-white py-1 shadow-lg shadow-[#07162C]/[0.08]">
          {languages.map((langItem) => (
            <button
              key={langItem.code}
              type="button"
              onClick={() => {
                setLanguage(langItem.code);
                setLangOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-[13px] transition-colors ${
                locale === langItem.code
                  ? "bg-[#07162C] font-semibold text-white"
                  : "text-[#07162C]/80 hover:bg-[#F4F4F2]"
              }`}
            >
              <span className="text-[15px]">{langItem.flag}</span>
              <span>{langItem.name}</span>
              {locale === langItem.code && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#E4B95A]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const renderAccordion = (
    key: string,
    label: string,
    icon: ReactNode,
    maxH: string,
    children: ReactNode
  ) => {
    const open = activeMobileDropdown === key;
    return (
      <div className="overflow-hidden rounded-2xl border border-[#07162C]/10 bg-white">
        <button
          type="button"
          onClick={() => toggleMobileDropdown(key)}
          aria-expanded={open}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl p-3.5 font-semibold text-[#07162C] transition-colors hover:bg-[#F4F4F2]"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 rounded-full bg-[#07162C] p-2 text-[#E4B95A]">
              {icon}
            </span>
            <span className="min-w-0 break-words text-left">{label}</span>
          </span>
          <ChevronDown
            size={15}
            className={`shrink-0 text-[#07162C]/50 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            open ? `${maxH} px-2 pb-3.5 opacity-100` : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-1 rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-3 text-sm">
            {children}
          </div>
        </div>
      </div>
    );
  };

  const mobileSubLink =
    "block min-w-0 break-words rounded-xl p-2 text-[13px] font-semibold text-[#07162C]/80 transition-colors hover:bg-white hover:text-[#07162C]";
  const mobileGroupLabel =
    "px-2 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#996515]";

  return (
    <header
      ref={headerRef}
      data-cms-section="global-navbar.navbar"
      className="sticky top-0 z-50 w-full overflow-x-clip border-b border-[#07162C]/10 bg-[#F4F4F2] pt-[env(safe-area-inset-top)]"
    >
      {/* ===== Top utility bar ===== */}
      <div className="relative z-50 bg-[#07162C] py-2 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] text-[11px] text-white sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] sm:text-[12px] lg:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(2rem,env(safe-area-inset-right))]">
        <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-1 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          <span className="hidden min-w-0 items-start gap-1.5 leading-snug text-white/75 md:inline-flex">
            <span className="relative mt-[5px] flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E4B95A] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E4B95A]" />
            </span>
            <span className="min-w-0 break-words">{t.banner}</span>
          </span>

          <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 md:justify-start xl:shrink-0 xl:justify-end">
            <SteadyLine className="hidden h-3 w-12 opacity-90 xl:block" />

            <Link
              href="/referrals"
              className="group hidden items-center gap-1 whitespace-nowrap font-medium text-white/80 transition-colors hover:text-[#E4B95A] md:inline-flex"
            >
              <span>{t.referPatient}</span>
              <ArrowRight
                size={12}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-start">
              <a
                href="tel:+19723251598,1"
                className="group text-center font-medium text-white/80 md:text-left"
              >
                {t.topCall}{" "}
                <span className="whitespace-nowrap font-bold text-[#E4B95A] group-hover:underline">
                  (972) 325-1598
                </span>
                <span className="hidden sm:inline">{" "}{t.topCallExt}</span>
                <span className="sm:hidden">{t.topCallExtShort}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Main navbar ===== */}
      <div
        className={`relative z-50 bg-[#F4F4F2] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] transition-all duration-300 sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(2rem,env(safe-area-inset-right))] ${
          isScrolled
            ? "py-2 shadow-[0_1px_12px_rgba(7,22,44,0.04)]"
            : "py-3 sm:py-3.5"
        }`}
      >
        <nav
          className="mx-auto flex w-full max-w-7xl min-w-0 items-center justify-between gap-3 sm:gap-4"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="group -ml-1 flex min-w-0 shrink items-center gap-2.5 rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07162C]/40 sm:gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A] transition-colors group-hover:bg-[#0A2140] sm:h-10 sm:w-10">
              <HeartHandshake size={18} className="sm:h-5 sm:w-5" />
            </div>
            <div className="flex min-w-0 flex-col justify-center leading-none">
              <span className="truncate text-[1.05rem] font-semibold tracking-tight text-[#07162C] min-[380px]:text-[1.15rem] sm:text-[1.35rem]">
                One Community
              </span>
              <span className="mt-0.5 truncate text-[9px] font-bold uppercase tracking-[0.18em] text-[#996515] sm:text-[10px]">
                Home Health
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div
            ref={desktopNavRef}
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-1"
          >
            <Link href="/" className={desktopLink}>
              {t.home}
            </Link>

            {/* Services mega menu */}
            <div className="group">
              <button
                type="button"
                data-nav-trigger
                onPointerEnter={reopenMenus}
                onClick={reopenMenus}
                onFocus={onTriggerFocus}
                className={`flex cursor-pointer items-center gap-1.5 ${desktopLink}`}
              >
                <span>{t.services}</span>
                <ChevronDown
                  size={14}
                  className="opacity-50 transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              <div
                className={`absolute left-1/2 top-full z-[60] -mt-2 w-[min(920px,calc(100vw-2rem))] -translate-x-1/2 pt-3 ${reveal} ${menusClosed ? "invisible! opacity-0! pointer-events-none!" : ""}`}
              >
                <div className="grid max-h-[calc(100dvh-10rem)] w-full grid-cols-12 overflow-y-auto overscroll-contain rounded-3xl border border-[#07162C]/10 bg-white p-2 shadow-2xl shadow-[#07162C]/10">
                  <div className="col-span-3 flex min-w-0 flex-col justify-between rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] p-6">
                    <div>
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                        <Stethoscope size={18} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                        {t.inHomeCare}
                      </span>
                      <h3 className="ohh-serif mt-2.5 text-xl font-light leading-snug text-[#07162C]">
                        {t.clinicalCareTitle}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-[#07162C]/70">
                        {t.clinicalCareDesc}
                      </p>
                    </div>
                    <Link
                      href="/request-care"
                      className="group/link mt-8 inline-flex w-max max-w-full items-center gap-2 text-sm font-semibold text-[#07162C] transition-colors hover:text-[#0A2140]"
                    >
                      <span className="border-b border-[#07162C] pb-0.5">
                        {t.scheduleAssessment}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>

                  <div className="col-span-9 flex min-w-0 flex-col gap-5 p-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="min-w-0">
                        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                          <Stethoscope size={13} className="shrink-0" />
                          <span>{t.clinicalDisciplines}</span>
                        </div>
                        <div className="space-y-1">
                          {skilledServices.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="group/item block rounded-xl px-3 py-2 transition-colors hover:bg-[#F4F4F2]"
                            >
                              <div className="break-words text-[13px] font-semibold text-[#07162C] group-hover/item:text-[#996515]">
                                {item.label}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="min-w-0">
                        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                          <Heart size={13} className="shrink-0" />
                          <span>{t.attendantCare}</span>
                        </div>
                        <div className="space-y-1">
                          {personalAttendantServices.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="group/item block rounded-xl px-3 py-2 transition-colors hover:bg-[#F4F4F2]"
                            >
                              <div className="break-words text-[13px] font-semibold text-[#07162C] group-hover/item:text-[#996515]">
                                {item.label}
                              </div>
                              <p className="break-words text-[11px] leading-snug text-[#07162C]/60">
                                {item.desc}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-[#07162C]/10" />

                    <div>
                      <div className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                        <Activity size={13} className="shrink-0" />
                        <span>{t.specialties}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {specialtyServices.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="rounded-full border border-[#07162C]/10 bg-[#F4F4F2] px-3 py-1 text-[12px] font-medium text-[#07162C]/80 transition-colors hover:bg-[#07162C] hover:text-white"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About dropdown */}
            <div className="group relative">
              <button
                type="button"
                data-nav-trigger
                onPointerEnter={reopenMenus}
                onClick={reopenMenus}
                onFocus={onTriggerFocus}
                className={`flex cursor-pointer items-center gap-1.5 ${desktopLink}`}
              >
                <span>{t.about}</span>
                <ChevronDown
                  size={14}
                  className="opacity-50 transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              <div
                className={`absolute left-0 top-full z-[60] w-[min(560px,calc(100vw-2rem))] pt-3 ${reveal} ${menusClosed ? "invisible! opacity-0! pointer-events-none!" : ""}`}
              >
                <div className="grid max-h-[calc(100dvh-10rem)] w-full grid-cols-12 overflow-y-auto overscroll-contain rounded-3xl border border-[#07162C]/10 bg-white p-2 shadow-2xl shadow-[#07162C]/10">
                  <div className="col-span-4 flex min-w-0 flex-col justify-between rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] p-5">
                    <div>
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                        <Heart size={18} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                        {t.whoWeAre}
                      </span>
                      <h3 className="ohh-serif mt-2.5 text-lg font-light leading-snug text-[#07162C]">
                        {t.getTeam}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-[#07162C]/70">
                        {t.getTeamDesc}
                      </p>
                    </div>
                    <Link
                      href="/about-us"
                      className="group/link mt-8 inline-flex w-max max-w-full items-center gap-2 text-sm font-semibold text-[#07162C] transition-colors hover:text-[#0A2140]"
                    >
                      <span className="border-b border-[#07162C] pb-0.5">
                        {t.fullStory}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>

                  <div className="col-span-8 flex min-w-0 flex-col justify-center gap-1 p-3">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group/sub flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[#F4F4F2]"
                      >
                        <div className="shrink-0 rounded-full bg-[#07162C] p-2 text-[#E4B95A]">
                          <item.icon size={15} />
                        </div>
                        <div className="min-w-0 pt-0.5">
                          <div className="break-words text-sm font-semibold text-[#07162C] group-hover/sub:text-[#996515]">
                            {item.label}
                          </div>
                          <p className="mt-0.5 break-words text-[11.5px] leading-snug text-[#07162C]/60">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Service area dropdown */}
            <div className="group relative">
              <button
                type="button"
                data-nav-trigger
                onPointerEnter={reopenMenus}
                onClick={reopenMenus}
                onFocus={onTriggerFocus}
                className={`flex cursor-pointer items-center gap-1.5 ${desktopLink}`}
              >
                <span>{t.serviceArea}</span>
                <ChevronDown
                  size={14}
                  className="opacity-50 transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              <div
                className={`absolute left-1/2 top-full z-[60] w-[min(600px,calc(100vw-2rem))] -translate-x-1/2 pt-3 ${reveal} ${menusClosed ? "invisible! opacity-0! pointer-events-none!" : ""}`}
              >
                <div className="grid max-h-[calc(100dvh-10rem)] w-full grid-cols-12 overflow-y-auto overscroll-contain rounded-3xl border border-[#07162C]/10 bg-white p-2 shadow-2xl shadow-[#07162C]/10">
                  <div className="col-span-4 flex min-w-0 flex-col justify-between rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] p-5">
                    <div>
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                        <MapPin size={18} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                        {t.areaTag}
                      </span>
                      <h3 className="ohh-serif mt-2.5 text-lg font-light leading-snug text-[#07162C]">
                        {t.areaTitle}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-[#07162C]/70">
                        {t.areaDesc}
                      </p>
                    </div>
                    <Link
                      href={SERVICE_AREA_PATH}
                      className="group/link mt-8 inline-flex w-max max-w-full items-center gap-2 text-sm font-semibold text-[#07162C] transition-colors hover:text-[#0A2140]"
                    >
                      <span className="border-b border-[#07162C] pb-0.5">
                        {t.areaAll}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>

                  <div className="col-span-8 min-w-0 p-3">
                    <div className="grid grid-cols-2 gap-1">
                      {cityLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group/sub block rounded-xl px-3 py-2 transition-colors hover:bg-[#F4F4F2]"
                        >
                          <div className="break-words text-[13px] font-semibold text-[#07162C] group-hover/sub:text-[#996515]">
                            {item.label}
                          </div>
                          <p className="text-[11px] leading-snug text-[#07162C]/60">
                            {item.county} {t.countySuffix}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/insurance-payment-options" className={desktopLink}>
              {t.insurance}
            </Link>

            {/* Resources dropdown */}
            <div className="group relative">
              <button
                type="button"
                data-nav-trigger
                onPointerEnter={reopenMenus}
                onClick={reopenMenus}
                onFocus={onTriggerFocus}
                className={`flex cursor-pointer items-center gap-1.5 ${desktopLink}`}
              >
                <span>{t.resources}</span>
                <ChevronDown
                  size={14}
                  className="opacity-50 transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              <div
                className={`absolute right-0 top-full z-[60] w-[min(560px,calc(100vw-2rem))] pt-3 ${reveal} ${menusClosed ? "invisible! opacity-0! pointer-events-none!" : ""}`}
              >
                <div className="grid max-h-[calc(100dvh-10rem)] w-full grid-cols-12 overflow-y-auto overscroll-contain rounded-3xl border border-[#07162C]/10 bg-white p-2 shadow-2xl shadow-[#07162C]/10">
                  <div className="col-span-4 flex min-w-0 flex-col justify-between rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] p-5">
                    <div>
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                        <BookOpen size={18} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                        {t.support}
                      </span>
                      <h3 className="ohh-serif mt-2.5 text-lg font-light leading-snug text-[#07162C]">
                        {t.guidesRes}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-[#07162C]/70">
                        {t.guidesResDesc}
                      </p>
                    </div>
                    <Link
                      href="/resources"
                      className="group/link mt-8 inline-flex w-max max-w-full items-center gap-2 text-sm font-semibold text-[#07162C] transition-colors hover:text-[#0A2140]"
                    >
                      <span className="border-b border-[#07162C] pb-0.5">
                        {t.browseAllRes}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>

                  <div className="col-span-8 flex min-w-0 flex-col justify-center gap-1 p-3">
                    {resourceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group/sub flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[#F4F4F2]"
                      >
                        <div className="shrink-0 rounded-full bg-[#07162C] p-2 text-[#E4B95A]">
                          <item.icon size={15} />
                        </div>
                        <div className="min-w-0 pt-0.5">
                          <div className="break-words text-sm font-semibold text-[#07162C] group-hover/sub:text-[#996515]">
                            {item.label}
                          </div>
                          <p className="mt-0.5 break-words text-[11.5px] leading-snug text-[#07162C]/60">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div className="hidden items-center gap-2 sm:flex">
              <ThemeToggle />
              <LangToggle />
            </div>

            <Link
              href="/request-care"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-[#07162C] bg-[#07162C] px-3.5 py-2 text-[12px] font-semibold text-[#E4B95A] transition-all hover:bg-[#0A2140] active:scale-[0.98] min-[480px]:inline-flex sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[13px]"
            >
              <HeartHandshake size={16} className="shrink-0" />
              <span>{t.requestCare}</span>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-[#07162C]/10 bg-white text-[#07162C] transition-colors hover:border-[#07162C]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07162C]/40 active:scale-95 xl:hidden"
            >
              <div className="relative flex h-5 w-5 items-center justify-center">
                <span
                  className={`absolute transition-all duration-300 ${
                    mobileMenuOpen
                      ? "scale-50 rotate-90 opacity-0"
                      : "scale-100 rotate-0 opacity-100"
                  }`}
                >
                  <Menu size={20} />
                </span>
                <span
                  className={`absolute transition-all duration-300 ${
                    mobileMenuOpen
                      ? "scale-100 rotate-0 text-[#996515] opacity-100"
                      : "scale-50 -rotate-90 opacity-0"
                  }`}
                >
                  <X size={20} />
                </span>
              </div>
            </button>
          </div>
        </nav>
      </div>

      {/* ===== Mobile / tablet drawer ===== */}
      <div
        className={`fixed inset-0 z-40 bg-[#07162C]/40 backdrop-blur-[3px] transition-opacity duration-300 xl:hidden ${
          mobileMenuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t.openMenu}
        inert={!mobileMenuOpen}
        className={`absolute inset-x-0 top-full z-[55] px-3 pt-2 transition-all duration-300 ease-in-out sm:px-6 xl:hidden ${
          mobileMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div
          className="mx-auto flex w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#07162C]/10 bg-white p-2 shadow-2xl shadow-[#07162C]/10 md:max-w-3xl"
          style={{ maxHeight: `calc(100dvh - ${headerH}px - 1.25rem - env(safe-area-inset-bottom))` }}
        >
          <div className="min-w-0 space-y-1 overflow-y-auto overscroll-contain p-2 [-webkit-overflow-scrolling:touch] sm:p-3">
            <div
              role="group"
              aria-label={t.language}
              className="mb-1 flex items-center justify-between gap-3 rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-3"
            >
              <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                <Globe size={14} className="shrink-0" />
                {t.language}
              </span>
              <div className="flex flex-wrap justify-end rounded-full border border-[#07162C]/10 bg-white p-0.5">
                {languages.map((langItem) => (
                  <button
                    key={langItem.code}
                    type="button"
                    onClick={() => setLanguage(langItem.code)}
                    aria-pressed={locale === langItem.code}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      locale === langItem.code
                        ? "bg-[#07162C] text-[#E4B95A]"
                        : "text-[#07162C]/80 hover:bg-[#F4F4F2]"
                    }`}
                  >
                    <span aria-hidden>{langItem.flag}</span>
                    {langItem.short}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-1 flex items-center justify-between gap-3 rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-3">
              <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#996515]">
                {language === "es" ? "Tema" : "Theme"}
              </span>
              <ThemeToggle />
            </div>

            <Link
              href="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 rounded-2xl border border-[#07162C]/10 bg-white p-3.5 font-semibold text-[#07162C] transition-colors hover:bg-[#F4F4F2]"
            >
              <span className="shrink-0 rounded-full bg-[#07162C] p-2 text-[#E4B95A]">
                <Home size={17} />
              </span>
              {t.home}
            </Link>

            {renderAccordion(
              "services",
              t.services,
              <Stethoscope size={17} />,
              "max-h-[1600px]",
              <>
                <p className={mobileGroupLabel}>{t.clinicalDisciplines}</p>
                {skilledServices.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={closeMobileMenu}
                    className={mobileSubLink}
                  >
                    {s.label}
                  </Link>
                ))}
                <div className="my-2 h-px w-full bg-[#07162C]/10" />
                <p className={mobileGroupLabel}>{t.attendantCare}</p>
                {personalAttendantServices.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={closeMobileMenu}
                    className={mobileSubLink}
                  >
                    {s.label}
                  </Link>
                ))}
                <div className="my-2 h-px w-full bg-[#07162C]/10" />
                <p className={mobileGroupLabel}>{t.specialties}</p>
                <div className="flex flex-wrap gap-1.5 p-2">
                  {specialtyServices.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={closeMobileMenu}
                      className="rounded-full border border-[#07162C]/10 bg-white px-3 py-1 text-[12px] font-medium text-[#07162C]/80 transition-colors hover:bg-[#07162C] hover:text-white"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </>
            )}

            {renderAccordion(
              "about",
              t.about,
              <Heart size={17} />,
              "max-h-[700px]",
              aboutLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={mobileSubLink}
                >
                  {item.label}
                  <span className="mt-0.5 block text-[11.5px] font-normal leading-snug text-[#07162C]/60">
                    {item.desc}
                  </span>
                </Link>
              ))
            )}

            {renderAccordion(
              "area",
              t.serviceArea,
              <MapPin size={17} />,
              "max-h-[900px]",
              <>
                <Link
                  href={SERVICE_AREA_PATH}
                  onClick={closeMobileMenu}
                  className={`${mobileSubLink} text-[#996515]`}
                >
                  {t.areaAllShort} →
                </Link>
                {cityLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={mobileSubLink}
                  >
                    {item.label}
                    <span className="mt-0.5 block text-[11.5px] font-normal leading-snug text-[#07162C]/60">
                      {item.county} {t.countySuffix}
                    </span>
                  </Link>
                ))}
              </>
            )}

            <Link
              href="/insurance-payment-options"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 rounded-2xl border border-[#07162C]/10 bg-white p-3.5 font-semibold text-[#07162C] transition-colors hover:bg-[#F4F4F2]"
            >
              <span className="shrink-0 rounded-full bg-[#07162C] p-2 text-[#E4B95A]">
                <CreditCard size={17} />
              </span>
              <span className="min-w-0 break-words">{t.insurance}</span>
            </Link>

            {renderAccordion(
              "resources",
              t.resources,
              <BookOpen size={17} />,
              "max-h-[700px]",
              resourceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={mobileSubLink}
                >
                  {item.label}
                  <span className="mt-0.5 block text-[11.5px] font-normal leading-snug text-[#07162C]/60">
                    {item.desc}
                  </span>
                </Link>
              ))
            )}

            <div className="space-y-3 pb-2 pt-3">
              <Link
                href="/request-care"
                onClick={closeMobileMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#07162C] bg-[#07162C] py-3.5 text-center font-semibold text-[#E4B95A] transition-all hover:bg-[#0A2140] active:scale-[0.98]"
              >
                <HeartHandshake size={18} className="shrink-0" />
                {t.requestCare}
              </Link>

              <div className="flex flex-col gap-1 rounded-2xl border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-3 text-center text-xs">
                <div className="break-words">
                  <span className="font-semibold text-[#996515]">
                    {t.newPatients}{" "}
                  </span>
                  <a
                    href="tel:+19723251598,1"
                    className="whitespace-nowrap font-bold text-[#07162C]"
                  >
                    (972) 325-1598, ext. 1
                  </a>
                </div>
                <div className="break-words">
                  <span className="font-semibold text-[#996515]">
                    {t.mainOffice}{" "}
                  </span>
                  <a
                    href="tel:9723251598"
                    className="whitespace-nowrap font-semibold text-[#07162C]"
                  >
                    (972) 325-1598
                  </a>
                </div>
              </div>

              <p className="px-2 pb-1 text-center text-[11px] leading-snug text-[#07162C]/60 md:hidden">
                {t.banner}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}