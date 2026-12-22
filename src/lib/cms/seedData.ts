import type { ICmsSection, PageCategory } from "@/src/lib/db/models/CmsPage";
import { siteConfig } from "@/src/constants/siteConfig";
import { COUNTY_COUNT } from "@/src/constants/serviceArea";
import { CITY_CONTENT } from "@/src/content/cityPages";
import { PAGES } from "@/src/seo/pages";
import { MESSAGES } from "@/src/i18n/messages";

// Locale JSONs
import aboutJson from "@/src/locales/about-us/about.json";
import ctaJson from "@/src/locales/about-us/cta.json";
import leadershipJson from "@/src/locales/about-us/leadership.json";
import qualityJson from "@/src/locales/about-us/quality.json";
import valuesJson from "@/src/locales/about-us/values.json";
import footerJson from "@/src/locales/footer/footer.json";
import careersJson from "@/src/locales/resources/careers.json";
import cnaAppJson from "@/src/locales/resources/cna-application.json";
import contactJson from "@/src/locales/resources/contact.json";
import employeeResourcesJson from "@/src/locales/resources/employee-resources.json";
import referralsJson from "@/src/locales/resources/referrals.json";
import resourcesJson from "@/src/locales/resources/resources.json";
import transportationJson from "@/src/locales/resources/transportation-data.json";
import adultsWithDisabilitiesJson from "@/src/locales/services/adults-with-disabilities.json";
import aidAndAttendanceJson from "@/src/locales/services/aid-and-attendance.json";
import chronicDiseaseJson from "@/src/locales/services/chronic-disease.json";
import companionCareJson from "@/src/locales/services/companion-care.json";
import dailyLifestyleJson from "@/src/locales/services/daily-lifestyle.json";
import fallPreventionJson from "@/src/locales/services/fall-prevention.json";
import homeHealthAideJson from "@/src/locales/services/home-health-aide.json";
import medicalSocialServicesJson from "@/src/locales/services/medical-social-services.json";
import medicationManagementJson from "@/src/locales/services/medication-management.json";
import occupationalTherapyJson from "@/src/locales/services/occupational-therapy.json";
import pediatricServicesJson from "@/src/locales/services/pediatric-services.json";
import physicalTherapyJson from "@/src/locales/services/physical-therapy.json";
import postSurgicalJson from "@/src/locales/services/post-surgical.json";
import respiteCareJson from "@/src/locales/services/respite-care.json";
import skilledNursingJson from "@/src/locales/services/skilled-nursing.json";
import speechTherapyJson from "@/src/locales/services/speech-therapy.json";
import veteranCareJson from "@/src/locales/services/veteran-care.json";
import woundCareJson from "@/src/locales/services/wound-care.json";

export interface SeedPageBlueprint {
  slug: string;
  route: string;
  category: PageCategory;
  title: Record<string, string>;
  seo: Record<string, { title: string; description: string }>;
  status: "published" | "draft";
  sections: ICmsSection[];
}

export const DEFAULT_LANGUAGES = [
  {
    code: "en",
    name: "English",
    short: "EN",
    flag: "🇺🇸",
    htmlLang: "en",
    og: "en_US",
    rtl: false,
    enabled: true,
    isDefault: true,
    sortOrder: 0,
  },
  {
    code: "es",
    name: "Español",
    short: "ES",
    flag: "🇪🇸",
    htmlLang: "es",
    og: "es_US",
    rtl: false,
    enabled: true,
    isDefault: false,
    sortOrder: 1,
  },
];

function normalizeFooterByLang(lang: "en" | "es") {
  return {
    bannerTitle: footerJson.banner.title[lang],
    bannerSubtitle: footerJson.banner.subtitle[lang],
    requestConsultation: footerJson.buttons.requestConsultation[lang],
    spanishCallback: footerJson.banner.spanishCallback[lang],
    privacyBannerLinkText:
      lang === "es"
        ? "Ver Aviso de Prácticas de Privacidad"
        : "View Notice of Privacy Practices",
    colNavigation: footerJson.columns.navigation[lang],
    colSkilled: lang === "es" ? "Atención Especializada" : "Skilled Care",
    colAttendant:
      lang === "es"
        ? "Cuidado Personal y de Asistencia"
        : "Attendant & Personal Care",
    colSpecialties: lang === "es" ? "Especialidades" : "Specialties",
    colAbout: lang === "es" ? "Nosotros" : "About Us",
    colResources: lang === "es" ? "Recursos y Apoyo" : "Resources",
    colOfficeInfo: footerJson.columns.officeInfo[lang],
    areasHeading: lang === "es" ? "Áreas que atendemos" : "Areas we serve",
    allCountiesLabel:
      lang === "es"
        ? `Los ${COUNTY_COUNT} condados`
        : `All ${COUNTY_COUNT} counties`,
    officePhoneLabel: footerJson.office.phoneLabel[lang],
    officePhoneLines: footerJson.office.phoneLines[lang],
    officeLocationLabel: footerJson.office.locationLabel[lang],
    officeHoursLabel: footerJson.office.hoursLabel[lang],
    officeHoursNote: footerJson.office.hoursNote[lang],
    officeCoverageLabel: footerJson.office.coverageLabel[lang],
    officeCoverageLines: footerJson.office.coverageLines[lang],
    officeDirectionsLink: footerJson.office.directionsLink[lang],
    copyright: footerJson.legal.copyright[lang],
    licenseLine:
      lang === "es"
        ? "Licenciado por la Comisión de Salud y Servicios Humanos de Texas · Certificado por Medicare"
        : "Licensed by the Texas Health and Human Services Commission · Medicare-certified",
    operatedBy: footerJson.legal.operatedBy[lang],
    navLinks: footerJson.navLinks.map((l) => ({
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

function servicePageBlueprint(
  slug: string,
  seoKey: keyof typeof PAGES,
  labelEn: string,
  labelEs: string,
  jsonData: { en: Record<string, unknown>; es: Record<string, unknown> }
): SeedPageBlueprint {
  const seoEntry = PAGES[seoKey];
  return {
    slug,
    route: seoEntry.path,
    category: "services",
    title: { en: labelEn, es: labelEs },
    seo: {
      en: seoEntry.en,
      es: seoEntry.es,
    },
    status: "published",
    sections: [
      {
        id: "main",
        type: "locale-bundle",
        label: `${labelEn} Content`,
        order: 0,
        visible: true,
        data: {
          en: jsonData.en,
          es: jsonData.es,
        },
      },
    ],
  };
}

export function buildSeedPages(): SeedPageBlueprint[] {
  const pages: SeedPageBlueprint[] = [
    // ==================== GLOBAL SITE SETTINGS ====================
    {
      slug: "global-site",
      route: "__global__",
      category: "global",
      title: { en: "Global Site Identity & Contact", es: "Identidad y Contacto del Sitio", fr: "Identité et Contact du Site" },
      seo: {},
      status: "published",
      sections: [
        {
          id: "identity",
          type: "site-identity",
          label: "Site Identity & Office Contact",
          order: 0,
          visible: true,
          data: {
            en: {
              name: siteConfig.name,
              legalName: siteConfig.legalName,
              dba: siteConfig.dba,
              tagline: siteConfig.tagline.en,
              addressStreet: siteConfig.address.street,
              addressCity: siteConfig.address.city,
              addressState: siteConfig.address.state,
              addressZip: siteConfig.address.zip,
              addressNote: siteConfig.address.note.en,
              phone: siteConfig.contact.phone,
              phoneTel: siteConfig.contact.phoneTel,
              intakePhone: "(972) 325-1598, ext. 1",
              intakePhoneTel: "+19723251598,1",
              fax: siteConfig.contact.fax,
              email: siteConfig.contact.email,
              intakeEmail: "intake@onechh.com",
              hours: siteConfig.hours.en,
              skipToContent: "Skip to main content",
            },
            es: {
              name: siteConfig.name,
              legalName: siteConfig.legalName,
              dba: siteConfig.dba,
              tagline: siteConfig.tagline.es,
              addressStreet: siteConfig.address.street,
              addressCity: siteConfig.address.city,
              addressState: siteConfig.address.state,
              addressZip: siteConfig.address.zip,
              addressNote: siteConfig.address.note.es,
              phone: siteConfig.contact.phone,
              phoneTel: siteConfig.contact.phoneTel,
              intakePhone: "(972) 325-1598, ext. 1",
              intakePhoneTel: "+19723251598,1",
              fax: siteConfig.contact.fax,
              email: siteConfig.contact.email,
              intakeEmail: "intake@onechh.com",
              hours: siteConfig.hours.es,
              skipToContent: "Saltar al contenido principal",
            },
          },
        },
        {
          id: "forms",
          type: "form-urls",
          label: "Embedded Form URLs",
          order: 1,
          visible: true,
          data: {
            en: {
              requestCareFormUrl: "https://form.jotform.com/262855342857165",
              requestCareFormHeight: "690px",
              referralsFormUrl: "https://form.jotform.com/262856103710149",
              referralsFormHeight: "690px",
              cnaApplicationFormUrl:
                "https://api.leadconnectorhq.com/widget/form/CVmf48hEsjtgJ7Wim2tX",
              cnaApplicationFormHeight: "700px",
              serviceAreaMapUrl:
                "https://www.openstreetmap.org/export/embed.html?bbox=-97.70%2C32.40%2C-96.20%2C33.50&layer=mapnik&marker=32.7767%2C-96.7970",
            },
            es: {
              requestCareFormUrl: "https://form.jotform.com/262855342857165",
              requestCareFormHeight: "690px",
              referralsFormUrl: "https://form.jotform.com/262856103710149",
              referralsFormHeight: "690px",
              cnaApplicationFormUrl:
                "https://api.leadconnectorhq.com/widget/form/CVmf48hEsjtgJ7Wim2tX",
              cnaApplicationFormHeight: "700px",
              serviceAreaMapUrl:
                "https://www.openstreetmap.org/export/embed.html?bbox=-97.70%2C32.40%2C-96.20%2C33.50&layer=mapnik&marker=32.7767%2C-96.7970",
            },
          },
        },
      ],
    },

    // ==================== GLOBAL NAVBAR ====================
    {
      slug: "global-navbar",
      route: "__global__",
      category: "global",
      title: { en: "Global Navigation Bar", es: "Barra de Navegación Global", fr: "Barre de Navigation Globale" },
      seo: {},
      status: "published",
      sections: [
        {
          id: "navbar",
          type: "navbar",
          label: "Header & Navigation Labels",
          order: 0,
          visible: true,
          data: {
            en: {
              banner: "JACOP Healthcare Services, Inc., doing business as One Community Home Health",
              referPatient: "Refer a patient",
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
              areaDesc: "Find home health care in your city, or check that we cover your address.",
              areaAll: "View all counties & cities",
              areaAllShort: "All counties & cities",
              countySuffix: "County",
              resources: "Resources",
              requestCare: "Request care",
              evvHelp: "EVV Clock-In Help",
              inHomeCare: "In-home care",
              clinicalCareTitle: "Comprehensive care options",
              clinicalCareDesc: "Skilled clinical care and compassionate personal attendant services tailored for DFW families.",
              scheduleAssessment: "Schedule an assessment",
              clinicalDisciplines: "Skilled care",
              attendantCare: "Attendant & personal care",
              specialties: "Specialties",
              whoWeAre: "Who we are",
              getTeam: "Get to know our team",
              getTeamDesc: "Rooted in trust, led by clinicians who call this community home.",
              fullStory: "Our full story",
              support: "Support",
              guidesRes: "Guides & resources",
              guidesResDesc: "Forms, FAQs, and support for clients, families, and our care team.",
              browseAllRes: "Browse all resources",
              language: "Language",
              openMenu: "Open navigation menu",
              closeMenu: "Close navigation menu",
            },
            es: {
              banner: "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health",
              referPatient: "Referir a un paciente",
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
              areaDesc: "Encuentre atención médica en el hogar en su ciudad o confirme que cubrimos su dirección.",
              areaAll: "Ver todos los condados y ciudades",
              areaAllShort: "Todos los condados y ciudades",
              countySuffix: "Condado",
              resources: "Recursos",
              requestCare: "Solicitar atención",
              evvHelp: "Ayuda con EVV",
              inHomeCare: "Cuidado en casa",
              clinicalCareTitle: "Opciones integrales de atención",
              clinicalCareDesc: "Atención clínica especializada y servicios de asistencia personal adaptados para familias de DFW.",
              scheduleAssessment: "Programar una evaluación",
              clinicalDisciplines: "Atención especializada",
              attendantCare: "Cuidado personal y de asistencia",
              specialties: "Especialidades",
              whoWeAre: "Quiénes somos",
              getTeam: "Conozca a nuestro equipo",
              getTeamDesc: "Arraigados en la confianza, dirigidos por profesionales clínicos que llaman hogar a esta comunidad.",
              fullStory: "Nuestra historia completa",
              support: "Apoyo",
              guidesRes: "Guías y recursos",
              guidesResDesc: "Formularios, preguntas frecuentes y apoyo para clientes, familias y nuestro equipo de atención.",
              browseAllRes: "Ver todos los recursos",
              language: "Idioma",
              openMenu: "Abrir menú de navegación",
              closeMenu: "Cerrar menú de navegación",
            },
            fr: {
              banner: "JACOP Healthcare Services, Inc., exerçant sous le nom One Community Home Health. Au service des clients depuis 2010",
              referPatient: "Orienter un patient",
              newPatients: "Nouveaux clients et orientations :",
              newPatientsShort: "Nouveaux clients :",
              mainOffice: "Bureau principal :",
              mainOfficeShort: "Bureau :",
              home: "Accueil",
              services: "Services",
              about: "À propos",
              insurance: "Assurance et paiement",
              serviceArea: "Zone desservie",
              areaTag: "Où nous intervenons",
              areaTitle: `Soins dans ${COUNTY_COUNT} comtés du nord du Texas`,
              areaDesc: "Trouvez des soins à domicile dans votre ville ou vérifiez notre couverture.",
              areaAll: "Voir tous les comtés et villes",
              areaAllShort: "Tous les comtés et villes",
              countySuffix: "Comté",
              resources: "Ressources",
              requestCare: "Demander des soins",
              evvHelp: "Aide pointage EVV",
              inHomeCare: "Soins à domicile",
              clinicalCareTitle: "Options de soins complètes",
              clinicalCareDesc: "Soins cliniques spécialisés et aide personnelle attentionnée pour les familles de DFW.",
              scheduleAssessment: "Planifier une évaluation",
              clinicalDisciplines: "Soins spécialisés",
              attendantCare: "Aide personnelle",
              specialties: "Spécialités",
              whoWeAre: "Qui nous sommes",
              getTeam: "Rencontrez notre équipe",
              getTeamDesc: "Ancrés dans la confiance, dirigés par des cliniciens de votre communauté.",
              fullStory: "Notre histoire complète",
              support: "Soutien",
              guidesRes: "Guides et ressources",
              guidesResDesc: "Formulaires, FAQ et accompagnement pour les clients et les familles.",
              browseAllRes: "Parcourir les ressources",
              language: "Langue",
              openMenu: "Ouvrir le menu de navigation",
              closeMenu: "Fermer le menu de navigation",
            },
          },
        },
      ],
    },

    // ==================== GLOBAL FOOTER ====================
    {
      slug: "global-footer",
      route: "__global__",
      category: "global",
      title: { en: "Global Footer", es: "Pie de Página Global", fr: "Pied de Page Global" },
      seo: {},
      status: "published",
      sections: [
        {
          id: "footer",
          type: "footer",
          label: "Footer Banner, Links & Legal",
          order: 0,
          visible: true,
          data: {
            en: normalizeFooterByLang("en"),
            es: normalizeFooterByLang("es"),
            fr: {
              ...normalizeFooterByLang("en"),
              bannerTitle: "Nous acceptons de nouveaux clients",
              bannerSubtitle: "Des soins à domicile attentionnés, là où vit votre famille.",
              requestConsultation: "Demander une consultation",
              privacyBannerText: "Des questions sur nos services ou votre couverture d'assurance ? Consultez notre Avis de pratiques de confidentialité.",
              privacyBannerLinkText: "Voir l'avis de confidentialité",
              colNavigation: "Navigation",
              colSkilled: "Soins spécialisés",
              colAttendant: "Aide personnelle",
              colSpecialties: "Spécialités",
              colAbout: "À propos",
              colResources: "Ressources",
              colOfficeInfo: "Bureau",
              areasHeading: "Zones desservies",
              allCountiesLabel: `Les ${COUNTY_COUNT} comtés`,
            },
          },
        },
      ],
    },

    // ==================== HOME PAGE (8 REORDERABLE SECTIONS) ====================
    {
      slug: "home",
      route: "/",
      category: "core",
      title: { en: "Home Page", es: "Página de Inicio", fr: "Page d'Accueil" },
      seo: {
        en: PAGES.home.en,
        es: PAGES.home.es,
        fr: {
          title: `One Community Home Health | ${MESSAGES.fr.siteTagline}`,
          description: MESSAGES.fr.siteDescription,
        },
      },
      status: "published",
      sections: [
        {
          id: "hero",
          type: "hero",
          label: "Hero Banner",
          order: 0,
          visible: true,
          data: {
            en: {
              badge: "NOW ACCEPTING REFERRALS · DFW METROPLEX",
              title: "Helping you stay where you belong",
              subtitle:
                "Compassionate, professional home health care across the Dallas-Fort Worth Metroplex — individualized plans of care, coordinated with your physicians, delivered where you’re most comfortable: home.",
              legacy:
                "JACOP Healthcare Services, Inc., serving clients since 2010, is now doing business as One Community Home Health.",
              requestCare: "Request Care",
              requestCareHref: "/request-care",
              referPatient: "Refer a Patient",
              referPatientHref: "/referrals",
              phoneLabel: "(972) 325-1598, ext. 1",
              phoneHref: "tel:+19723251598,1",
              posterImage: "/assets/hero-poster.jpg",
              videoUrl: "/assets/hero.mp4",
            },
            es: {
              badge: "AHORA SE ACEPTAN REFERENCIAS · DFW METROPLEX",
              title: "Ayudándole a quedarse donde pertenece",
              subtitle:
                "Cuidado de salud a domicilio compasivo y profesional en todo el Metroplex de Dallas-Fort Worth: planes de atención individualizados, coordinados con sus médicos y entregados donde se siente más cómodo: su hogar.",
              legacy:
                "JACOP Healthcare Services, Inc., que atiende a clientes desde 2010, ahora opera bajo el nombre de One Community Home Health.",
              requestCare: "Solicitar Cuidado",
              requestCareHref: "/request-care",
              referPatient: "Referir a un Paciente",
              referPatientHref: "/referrals",
              phoneLabel: "(972) 325-1598, ext. 1",
              phoneHref: "tel:+19723251598,1",
              posterImage: "/assets/hero-poster.jpg",
              videoUrl: "/assets/hero.mp4",
            },
            fr: {
              badge: MESSAGES.fr.hero.badge,
              title: MESSAGES.fr.hero.title,
              subtitle: MESSAGES.fr.hero.subtitle,
              legacy: MESSAGES.fr.hero.legacy,
              requestCare: MESSAGES.fr.hero.requestCare,
              requestCareHref: "/request-care",
              referPatient: MESSAGES.fr.hero.referPatient,
              referPatientHref: "/referrals",
              phoneLabel: "(972) 325-1598, ext. 1",
              phoneHref: "tel:+19723251598,1",
              posterImage: "/assets/hero-poster.jpg",
              videoUrl: "/assets/hero.mp4",
            },
          },
        },
        {
          id: "insurance-ticker",
          type: "ticker",
          label: "Insurance Ticker Strip",
          order: 1,
          visible: true,
          data: {
            en: {
              heading: "Insurance and payment we accept",
              items: [
                "Medicare",
                "Texas Medicaid",
                "Molina Healthcare of Texas",
                "Superior HealthPlan",
                "UnitedHealthcare Community Plan",
                "Wellpoint Texas",
                "Aetna Better Health of Texas",
                "VA Community Care",
                "Private Pay",
              ],
            },
            es: {
              heading: "Seguros y pagos que aceptamos",
              items: [
                "Medicare",
                "Texas Medicaid",
                "Molina Healthcare of Texas",
                "Superior HealthPlan",
                "UnitedHealthcare Community Plan",
                "Wellpoint Texas",
                "Aetna Better Health of Texas",
                "VA Community Care",
                "Pago Privado",
              ],
            },
            fr: {
              heading: "Assurances et modes de paiement acceptés",
              items: [
                "Medicare",
                "Texas Medicaid",
                "Molina Healthcare of Texas",
                "Superior HealthPlan",
                "UnitedHealthcare Community Plan",
                "Wellpoint Texas",
                "Aetna Better Health of Texas",
                "VA Community Care",
                "Paiement privé",
              ],
            },
          },
        },
        {
          id: "about-trust",
          type: "trust",
          label: "About & Trust Legacy",
          order: 2,
          visible: true,
          data: {
            en: {
              badge: "Serving clients since 2010",
              heading: "A trusted legacy of",
              headingHighlight: "compassionate care.",
              paragraph:
                "JACOP Healthcare Services, Inc., doing business as One Community Home Health, has served clients since 2010, carrying our nurse-founded care legacy forward under a clearer, community-centered brand.",
              sealEst: "Est. 2010",
              legalName:
                "JACOP Healthcare Services, Inc., doing business as One Community Home Health",
              v1Title: "Nurse-founded",
              v1Desc:
                "Serving DFW families since 2010, with clinical leadership and professional accountability.",
              v2Title: "Community focused",
              v2Desc:
                "Delivering individualized care across the Dallas-Fort Worth region.",
              v3Title: "Clinical excellence",
              v3Desc:
                "Dedicated care backed by institutional experience and oversight.",
              storyTag: "Our story",
              storyDesc:
                "JACOP Healthcare Services, Inc., doing business as One Community Home Health, partners with clients, families, and physicians from our Grand Prairie base to deliver personalized home care that promotes independence, dignity, and peace of mind.",
              readStory: "Read our full story",
              readStoryHref: "/about-us",
            },
            es: {
              badge: "Sirviendo a clientes desde 2010",
              heading: "Un legado de confianza en",
              headingHighlight: "cuidado compasivo.",
              paragraph:
                "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health, atiende a clientes desde 2010, llevando nuestro legado de cuidado fundado por enfermeras hacia adelante bajo una marca más clara y centrada en la comunidad.",
              sealEst: "Fundada 2010",
              legalName:
                "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health",
              v1Title: "Fundada por enfermeras",
              v1Desc:
                "Atendiendo a familias de DFW desde 2010, con liderazgo clínico y responsabilidad profesional.",
              v2Title: "Enfoque comunitario",
              v2Desc:
                "Brindando atención individualizada en toda la región de Dallas-Fort Worth.",
              v3Title: "Excelencia clínica",
              v3Desc:
                "Atención dedicada respaldada por experiencia institucional y supervisión.",
              storyTag: "Nuestra historia",
              storyDesc:
                "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health, se asocia con clientes, familias y médicos desde nuestra base en Grand Prairie para brindar atención domiciliaria personalizada que promueve la independencia, la dignidad y la tranquilidad.",
              readStory: "Lea nuestra historia completa",
              readStoryHref: "/about-us",
            },
          },
        },
        {
          id: "care-pathways",
          type: "pathways",
          label: "Who We Serve Pathways",
          order: 3,
          visible: true,
          data: {
            en: {
              eyebrow: "Who We Serve",
              heading: "Compassionate care tailored for every stage of life",
              description:
                "Professional, nurse-guided support delivered right to your doorstep. Explore our dedicated care pathways designed to preserve independence, dignity, and peace of mind.",
              pathways: [
                {
                  title: "Seniors",
                  desc: "Supporting safety, independence, recovery, and quality of life at home through specialized assistance and personalized care routines.",
                  badge: "Compassionate",
                  image: "/images/home_e.jpg",
                  footerText: "Learn more",
                  href: "/who-we-serve#support-0",
                  actionType: "button",
                  isDark: false,
                },
                {
                  title: "Veterans",
                  desc: "Respectful in-home care for veterans and eligible family members, coordinated with VA Community Care.",
                  badge: "Trusted",
                  image: "/images/home_b.jpg",
                  footerText: "Learn more",
                  href: "/services/veteran-care",
                  actionType: "text",
                  isDark: false,
                },
                {
                  title: "Adults with Disabilities",
                  desc: "Person-centered support that promotes dignity, everyday independence, and tailored assistance structured around unique personal needs.",
                  badge: "Personalized",
                  image: "/images/home_c.jpg",
                  footerText: "Learn more",
                  href: "/services/personal-attendant-services",
                  actionType: "text",
                  isDark: false,
                },
                {
                  title: "Pediatric Services",
                  desc: "In-home respite and attendant care for children with medical needs or disabilities. We accept STAR Kids, STAR, and CHIP, as well as private pay.",
                  badge: "Family-centered",
                  image: "/images/paediatric-care.jpg",
                  footerText: "Learn more",
                  href: "/services/pediatric-services",
                  actionType: "cta",
                  isDark: true,
                },
              ],
            },
            es: {
              eyebrow: "A Quién Servimos",
              heading: "Cuidado compasivo adaptado a cada etapa de la vida",
              description:
                "Apoyo profesional guiado por enfermeras entregado directamente en su puerta. Explore nuestros caminos de atención dedicados a preservar la independencia, la dignidad y la tranquilidad.",
              pathways: [
                {
                  title: "Adultos Mayores",
                  desc: "Apoyando la seguridad, independencia, recuperación y calidad de vida en el hogar a través de asistencia especializada y rutinas personalizadas.",
                  badge: "Compasivo",
                  image: "/images/home_e.jpg",
                  footerText: "Más información",
                  href: "/who-we-serve#support-0",
                  actionType: "button",
                  isDark: false,
                },
                {
                  title: "Veteranos",
                  desc: "Atención respetuosa en el hogar para veteranos y familiares elegibles, coordinada con VA Community Care.",
                  badge: "De Confianza",
                  image: "/images/home_b.jpg",
                  footerText: "Más información",
                  href: "/services/veteran-care",
                  actionType: "text",
                  isDark: false,
                },
                {
                  title: "Adultos con Discapacidades",
                  desc: "Apoyo centrado en la persona que promueve la dignidad, la independencia diaria y asistencia personalizada estructurada según necesidades únicas.",
                  badge: "Personalizado",
                  image: "/images/home_c.jpg",
                  footerText: "Más información",
                  href: "/services/personal-attendant-services",
                  actionType: "text",
                  isDark: false,
                },
                {
                  title: "Servicios Pediátricos",
                  desc: "Cuidado de relevo y asistencia en el hogar para niños con necesidades médicas o discapacidades. Aceptamos STAR Kids, STAR y CHIP, además de pago privado.",
                  badge: "Centrado en la familia",
                  image: "/images/paediatric-care.jpg",
                  footerText: "Más información",
                  href: "/services/pediatric-services",
                  actionType: "cta",
                  isDark: true,
                },
              ],
            },
          },
        },
        {
          id: "core-services",
          type: "services-grid",
          label: "Core Services Grid",
          order: 4,
          visible: true,
          data: {
            en: {
              eyebrow: "What We Provide",
              heading: "Comprehensive care built around your independence",
              subheading:
                "A full range of skilled care and attendant & personal care services delivered with compassion, expertise, and unwavering dedication.",
              clinicalTabLabel: "Skilled care",
              specialtyTabLabel: "Attendant & personal care",
              clinicalBadge: "Skilled care",
              specialtyBadge: "Attendant & personal",
              learnMore: "Learn more about care",
              bannerTag: "Personalized Plans",
              bannerHeading: "Not sure which care pathway is right for you?",
              bannerDesc:
                "Our nurse-founded leadership team will work directly with your family and physician to coordinate a custom care plan tailored precisely to your needs.",
              bannerBtn: "Request Free Consultation",
              bannerBtnHref: "/request-care",
              skilledServices: [
                { title: "Skilled Nursing", description: "Professional nursing care including assessments, medication administration, and ongoing clinical monitoring.", href: "/services/skilled-nursing" },
                { title: "Physical Therapy", description: "Restoring mobility, strength, and balance through personalized therapeutic exercise programs.", href: "/services/physical-therapy" },
                { title: "Occupational Therapy", description: "Helping clients regain independence in daily activities and adapt their environment for safety.", href: "/services/occupational-therapy" },
                { title: "Speech Therapy", description: "Supporting communication, swallowing, and cognitive skills for improved quality of life.", href: "/services/speech-therapy" },
                { title: "Medical Social Services", description: "Guidance with resources, counseling, and care coordination to support emotional and social needs.", href: "/services/medical-social-services" },
                { title: "Home Health Aide", description: "Hands-on assistance with personal care, mobility, and daily living tasks under clinical supervision.", href: "/services/home-health-aide" },
                { title: "Wound Care", description: "Expert assessment and management of complex or chronic wounds to promote healing.", href: "/services/wound-care" },
                { title: "Medication & Chronic Disease Management", description: "Support with medication adherence and ongoing management of chronic health conditions.", href: "/services/chronic-disease-management" },
                { title: "Post-Surgical / Post-Hospital Care", description: "Seamless recovery support after surgery or hospital discharge to reduce readmission risk.", href: "/services/post-surgical-care" },
                { title: "Fall Prevention & Home Safety", description: "Home evaluations and strategies designed to reduce fall risk and improve safety.", href: "/services/fall-prevention" },
              ],
              attendantServices: [
                { title: "Personal Attendant Services", description: "Hands-on help with bathing, dressing, meals, and getting around safely at home.", href: "/services/personal-attendant-services" },
                { title: "Get Paid to Care for a Loved One", description: "A family member or friend may be able to be hired and paid as the attendant.", href: "/services/get-paid-to-care-for-a-loved-one" },
                { title: "Companion Care", description: "Friendly presence and engagement to reduce isolation and support emotional wellbeing.", href: "/services/companion-care" },
                { title: "Respite Care", description: "Temporary relief for family caregivers while ensuring continuous, reliable support.", href: "/services/respite-care" },
                { title: "Daily Lifestyle Support", description: "Assistance with routines, light household tasks, and maintaining independence at home.", href: "/services/daily-lifestyle-support" },
                { title: "Veteran Care", description: "Respectful, specialized support tailored for veterans and coordinated with available benefits.", href: "/services/veteran-care" },
                { title: "Adults with Disabilities", description: "Person-centered care that promotes dignity, autonomy, and individualized daily support.", href: "/services/adults-with-disabilities" },
              ],
            },
            es: {
              eyebrow: "Lo Que Ofrecemos",
              heading: "Cuidado integral construido en torno a su independencia",
              subheading:
                "Una gama completa de cuidado especializado y servicios de asistente y cuidado personal brindados con compasión, experiencia y dedicación inquebrantable.",
              clinicalTabLabel: "Cuidado especializado",
              specialtyTabLabel: "Asistente y cuidado personal",
              clinicalBadge: "Cuidado especializado",
              specialtyBadge: "Asistente y personal",
              learnMore: "Conozca más sobre el cuidado",
              bannerTag: "Planes Personalizados",
              bannerHeading: "¿No está seguro de qué vía de atención es la adecuada?",
              bannerDesc:
                "Nuestro equipo de liderazgo fundado por enfermeras trabajará directamente con su familia y médico para coordinar un plan de atención personalizado a su medida.",
              bannerBtn: "Solicitar Consulta Gratuita",
              bannerBtnHref: "/request-care",
              skilledServices: [
                { title: "Enfermería Especializada", description: "Cuidado de enfermería profesional que incluye evaluaciones, administración de medicamentos y monitoreo clínico continuo.", href: "/services/skilled-nursing" },
                { title: "Fisioterapia", description: "Restauración de la movilidad, fuerza y equilibrio mediante programas de ejercicio terapéutico personalizado.", href: "/services/physical-therapy" },
                { title: "Terapia Ocupacional", description: "Ayudar a los clientes a recuperar la independencia en las actividades diarias y adaptar su entorno para mayor seguridad.", href: "/services/occupational-therapy" },
                { title: "Terapia del Habla", description: "Apoyo a la comunicación, la deglución y las habilidades cognitivas para mejorar la calidad de vida.", href: "/services/speech-therapy" },
                { title: "Servicios Sociales Médicos", description: "Orientación con recursos, asesoramiento y coordinación de cuidados para apoyar las necesidades emocionales y sociales.", href: "/services/medical-social-services" },
                { title: "Auxiliar de Salud en el Hogar", description: "Asistencia práctica con cuidado personal, movilidad y tareas de la vida diaria bajo supervisión clínica.", href: "/services/home-health-aide" },
                { title: "Cuidado de Heridas", description: "Evaluación y manejo experto de heridas complejas o crónicas para promover la cicatrización.", href: "/services/wound-care" },
                { title: "Gestión de Medicamentos y Enfermedades Crónicas", description: "Apoyo con la adherencia a la medicación y manejo continuo de condiciones de salud crónicas.", href: "/services/chronic-disease-management" },
                { title: "Cuidado Post-Quirúrgico / Post-Hospitalario", description: "Apoyo de recuperación sin interrupciones después de una cirugía o alta hospitalaria para reducir el riesgo de reingreso.", href: "/services/post-surgical-care" },
                { title: "Prevención de Caídas y Seguridad en el Hogar", description: "Evaluaciones del hogar y estrategias diseñadas para reducir el riesgo de caídas y mejorar la seguridad.", href: "/services/fall-prevention" },
              ],
              attendantServices: [
                { title: "Servicios de Asistencia Personal", description: "Ayuda práctica para bañarse, vestirse, comer y moverse con seguridad en casa.", href: "/services/personal-attendant-services" },
                { title: "Reciba un Pago por Cuidar a un Ser Querido", description: "Un familiar o amigo puede ser contratado y recibir pago como asistente.", href: "/services/get-paid-to-care-for-a-loved-one" },
                { title: "Cuidado de Compañía", description: "Presencia amigable y compromiso para reducir el aislamiento y apoyar el bienestar emocional.", href: "/services/companion-care" },
                { title: "Cuidado de Respiro", description: "Alivio temporal para los cuidadores familiares asegurando un apoyo continuo y confiable.", href: "/services/respite-care" },
                { title: "Apoyo Diario de Estilo de Vida", description: "Asistencia con rutinas, tareas domésticas ligeras y mantenimiento de la independencia en el hogar.", href: "/services/daily-lifestyle-support" },
                { title: "Cuidado para Veteranos", description: "Apoyo respetuoso y especializado adaptado para veteranos y coordinado con los beneficios disponibles.", href: "/services/veteran-care" },
                { title: "Adultos con Discapacidades", description: "Cuidado centrado en la persona que promueve la dignidad, autonomía y apoyo diario individualizado.", href: "/services/adults-with-disabilities" },
              ],
            },
          },
        },
        {
          id: "coverage-options",
          type: "insurance",
          label: "Coverage & Payment Options",
          order: 5,
          visible: true,
          data: {
            en: {
              badge: "Coverage & Payment Options",
              heading: "Coverage and payment options",
              intro:
                "We work with Medicare, Texas Medicaid, the VA, and private payment. Our team verifies your coverage and handles authorizations before care begins, so you don't have to figure it out on your own.",
              verifyTitle: "What we handle for you",
              verify: [
                "We check your insurance eligibility directly.",
                "Prior authorizations are handled before care begins.",
                "Not sure what you have? Call and we'll check for you.",
              ],
              call: "Call",
              contact: "Contact our team",
              contactHref: "/contact",
              medicareTitle: "Medicare",
              medicareLead: "Medicare-certified home health",
              medicareBody:
                "Medicare covers skilled care at home: nursing, physical, occupational, and speech therapy, medical social services, and home health aide visits ordered as part of your plan of care.",
              medicareNote:
                "To receive care from us, you need both Medicare Part A and Part B. We can't accept Part A alone or Part B alone. Coverage depends on eligibility and documented medical necessity, and your physician must order the services.",
              medicaidTitle: "Texas Medicaid",
              medicaidLead: "Managed care and traditional programs",
              medicaidBody:
                "We're licensed for all four Texas Medicaid managed care programs and the traditional state programs. Whether we can serve you depends on your program, plan, and county. The fastest way to find out is to call us and read the front of your card.",
              plansLabel: "Plans we accept",
              traditionalName: "Traditional Texas Medicaid",
              traditional:
                "We also serve members of HHSC-administered programs, including Primary Home Care and Community Attendant Services: attendant care for people who need help with daily activities and aren't in managed care.",
              notSure: "Not sure which program or plan you're in? Call",
              notSureEnd:
                "and read us what's on the front of your card. We'll tell you in one call whether we can serve you.",
              vaTitle: "VA Community Care",
              vaLead: "For veterans",
              vaBody:
                "We serve veterans with authorized home care through VA Community Care. A VA referral and authorization must be in place before services begin. Call us and we'll help you understand what's needed.",
              payTitle: "Private pay",
              payLead: "Private payment arrangements",
              payBody:
                "If you don't have coverage, or want services beyond what your plan authorizes, we offer private payment arrangements. Rates and availability are discussed during your consultation.",
              footer:
                "Coverage and authorization vary by plan, product, eligibility, service, and location. Acceptance of a plan doesn't guarantee coverage of a specific service. We verify benefits and obtain authorization before care begins.",
            },
            es: {
              badge: "Opciones de Cobertura y Pago",
              heading: "Opciones de cobertura y pago",
              intro:
                "Trabajamos con Medicare, Medicaid de Texas, el VA y pago privado. Nuestro equipo verifica su cobertura y gestiona las autorizaciones antes de que comience la atención, para que no tenga que resolverlo por su cuenta.",
              verifyTitle: "Lo que gestionamos por usted",
              verify: [
                "Verificamos directamente su elegibilidad de seguro.",
                "Gestionamos las autorizaciones previas antes de comenzar la atención.",
                "¿No está seguro de qué cobertura tiene? Llame y la revisamos por usted.",
              ],
              call: "Llamar",
              contact: "Contacte a nuestro equipo",
              contactHref: "/contact",
              medicareTitle: "Medicare",
              medicareLead: "Salud en el hogar certificada por Medicare",
              medicareBody:
                "Medicare cubre la atención especializada en el hogar: enfermería, terapia física, ocupacional y del habla, servicios sociales médicos y visitas de auxiliares de salud en el hogar indicadas en su plan de atención.",
              medicareNote:
                "Para recibir atención con nosotros, necesita tanto la Parte A como la Parte B de Medicare. No podemos aceptar solo la Parte A ni solo la Parte B. La cobertura depende de la elegibilidad y de la necesidad médica documentada, y su médico debe ordenar los servicios.",
              medicaidTitle: "Medicaid de Texas",
              medicaidLead: "Atención administrada y programas tradicionales",
              medicaidBody:
                "Tenemos licencia para los cuatro programas de atención administrada de Medicaid de Texas y para los programas estatales tradicionales. Que podamos atenderle depende de su programa, su plan y su condado. Lo más rápido es llamarnos y leernos el frente de su tarjeta.",
              plansLabel: "Planes que aceptamos",
              traditionalName: "Medicaid tradicional de Texas",
              traditional:
                "También atendemos a miembros de los programas administrados por HHSC, incluidos Primary Home Care y Community Attendant Services: atención de asistente para personas que necesitan ayuda con las actividades diarias y no están en atención administrada.",
              notSure: "¿No sabe en qué programa o plan está? Llame al",
              notSureEnd:
                "y léanos lo que dice el frente de su tarjeta. En una sola llamada le diremos si podemos atenderle.",
              vaTitle: "VA Community Care",
              vaLead: "Para veteranos",
              vaBody:
                "Atendemos a veteranos con atención domiciliaria autorizada a través de VA Community Care. Debe existir una remisión y autorización del VA antes de comenzar los servicios. Llámenos y le ayudamos a entender qué se necesita.",
              payTitle: "Pago privado",
              payLead: "Arreglos de pago privado",
              payBody:
                "Si no tiene cobertura, o desea servicios adicionales a los que autoriza su plan, ofrecemos arreglos de pago privado. Las tarifas y la disponibilidad se hablan durante su consulta.",
              footer:
                "La cobertura y la autorización varían según el plan, el producto, la elegibilidad, el servicio y la ubicación. Aceptar un plan no garantiza la cobertura de un servicio específico. Verificamos los beneficios y obtenemos la autorización antes de comenzar la atención.",
            },
          },
        },
        {
          id: "why-choose-us",
          type: "why-us",
          label: "Why Families Choose Us",
          order: 6,
          visible: true,
          data: {
            en: {
              badge: "Trusted Home Health Excellence Since 2010",
              headingMain: "Why Families Choose",
              headingHighlight: "One Community",
              description:
                "Care that feels like home. Talk with our team about your needs, coverage, and next steps.",
              quote:
                '"Founder-led clinical leadership and responsive communication gave our family complete peace of mind."',
              networkTitle: "The Family Care Network",
              reviewLabel: "Verified Client Review",
              card1Title: "Decades of Nursing Experience",
              card1Desc:
                "Founder-led clinical leadership. Serving DFW families since 2010.",
              card2Title: "A Proven Care Legacy",
              card2Desc:
                "A care legacy serving clients since 2010, now presented under JACOP Healthcare Services, Inc., doing business as One Community Home Health.",
              card3Title: "Individualized Coordination",
              card3Desc:
                "Individualized care closely coordinated with physicians, families, and caregivers.",
              card4Title: "Responsive Communication",
              card4Desc:
                "Responsive communication and dedicated client/caregiver education every step of the way.",
            },
            es: {
              badge: "Excelencia en Salud en el Hogar de Confianza Desde 2010",
              headingMain: "Por Qué las Familias Eligen",
              headingHighlight: "One Community",
              description:
                "Cuidado que se siente como en casa. Hable con nuestro equipo sobre sus necesidades, cobertura y próximos pasos.",
              quote:
                '"El liderazgo clínico dirigido por el fundador y la comunicación receptiva le dieron a nuestra familia total tranquilidad."',
              networkTitle: "La Red de Cuidado Familiar",
              reviewLabel: "Reseña de Cliente Verificada",
              card1Title: "Décadas de Experiencia en Enfermería",
              card1Desc:
                "Liderazgo clínico dirigido por el fundador. Atendiendo a familias de DFW desde 2010.",
              card2Title: "Un Legado de Cuidado Comprobado",
              card2Desc:
                "Un legado de atención que atiende a clientes desde 2010, ahora presentado bajo JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health.",
              card3Title: "Coordinación Individualizada",
              card3Desc:
                "Cuidado individualizado estrechamente coordinado con médicos, familias y cuidadores.",
              card4Title: "Comunicación Receptiva",
              card4Desc:
                "Comunicación receptiva y educación dedicada para clientes y cuidadores en cada paso del camino.",
            },
          },
        },
        {
          id: "contact-intake",
          type: "contact",
          label: "Contact & Intake Bento",
          order: 7,
          visible: true,
          data: {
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
          },
        },
      ],
    },

    // ==================== ABOUT US ====================
    {
      slug: "about-us",
      route: "/about-us",
      category: "core",
      title: { en: "About Us", es: "Sobre Nosotros" },
      seo: { en: PAGES.aboutUs.en, es: PAGES.aboutUs.es },
      status: "published",
      sections: [
        {
          id: "header",
          type: "locale-bundle",
          label: "About Overview & Testimonials",
          order: 0,
          visible: true,
          data: {
            en: {
              heroEyebrow: "About One Community Home Health",
              heroTitleA: "Home health care that",
              heroTitleB: "shows up.",
              heroBody:
                "One Community Home Health brings skilled nursing, therapy, and daily personal care to people in their own homes across North Texas, led by a nurse and built around how each person actually lives.",
              call: "Call",
              request: "Request care",
              glanceTitle: "At a glance",
            },
            es: {
              heroEyebrow: "Sobre One Community Home Health",
              heroTitleA: "Atención médica en el hogar que",
              heroTitleB: "cumple",
              heroBody:
                "One Community Home Health lleva enfermería especializada, terapia y cuidado personal diario a las personas en sus propios hogares en el norte de Texas, dirigido por una enfermera y adaptado a cómo vive realmente cada persona.",
              call: "Llamar",
              request: "Solicitar atención",
              glanceTitle: "De un vistazo",
            },
          },
        },
        {
          id: "legacy",
          type: "locale-bundle",
          label: "Our Story & Core Mission",
          order: 1,
          visible: true,
          data: {
            en: aboutJson.en as Record<string, unknown>,
            es: aboutJson.es as Record<string, unknown>,
          },
        },
        {
          id: "values",
          type: "locale-bundle",
          label: "Core Values",
          order: 2,
          visible: true,
          data: {
            en: valuesJson.en as Record<string, unknown>,
            es: valuesJson.es as Record<string, unknown>,
          },
        },
        {
          id: "quality",
          type: "locale-bundle",
          label: "Commitment to Quality",
          order: 3,
          visible: true,
          data: {
            en: qualityJson.en as Record<string, unknown>,
            es: qualityJson.es as Record<string, unknown>,
          },
        },
      ],
    },

    // ==================== LEADERSHIP ====================
    {
      slug: "about-us/leadership",
      route: "/about-us/leadership",
      category: "core",
      title: { en: "Leadership Team", es: "Equipo de Liderazgo" },
      seo: { en: PAGES.leadership.en, es: PAGES.leadership.es },
      status: "published",
      sections: [
        {
          id: "leadership",
          type: "locale-bundle",
          label: "Leadership Bio & Philosophy",
          order: 0,
          visible: true,
          data: {
            en: leadershipJson.en as Record<string, unknown>,
            es: leadershipJson.es as Record<string, unknown>,
          },
        },
        {
          id: "cta",
          type: "locale-bundle",
          label: "Bottom CTA",
          order: 1,
          visible: true,
          data: {
            en: ctaJson.en as Record<string, unknown>,
            es: ctaJson.es as Record<string, unknown>,
          },
        },
      ],
    },

    // ==================== WHO WE SERVE ====================
    {
      slug: "who-we-serve",
      route: "/who-we-serve",
      category: "core",
      title: { en: "Who We Serve", es: "A Quién Servimos" },
      seo: { en: PAGES.whoWeServe.en, es: PAGES.whoWeServe.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Who We Serve Overview",
          order: 0,
          visible: true,
          data: {
            en: {
              eyebrow: "Who We Serve",
              heading: "Compassionate care tailored for every stage of life",
              description:
                "Professional, nurse-guided support delivered right to your doorstep. Explore our dedicated care pathways designed to preserve independence, dignity, and peace of mind.",
              seniorsTitle: "Seniors",
              seniorsDesc:
                "Supporting safety, independence, recovery, and quality of life at home through specialized assistance and personalized care routines.",
              veteransTitle: "Veterans",
              veteransDesc:
                "Respectful in-home care for veterans and eligible family members, coordinated with VA Community Care.",
              disabilitiesTitle: "Adults with Disabilities",
              disabilitiesDesc:
                "Person-centered support that promotes dignity, everyday independence, and tailored assistance structured around unique personal needs.",
              pediatricTitle: "Pediatric Services",
              pediatricDesc:
                "In-home respite and attendant care for children with medical needs or disabilities. We accept STAR Kids, STAR, and CHIP, as well as private pay.",
              trustedBadge: "Trusted",
              personalizedBadge: "Personalized",
              requestConsultation: "Request consultation",
              vaIntegration: "Official VA Resource Integration",
              customSupport: "Customized Daily Support",
              explorePediatric: "Explore Pediatric Services",
            },
            es: {
              eyebrow: "A Quién Servimos",
              heading: "Cuidado compasivo adaptado a cada etapa de la vida",
              description:
                "Apoyo profesional guiado por enfermeras entregado directamente en su puerta. Explore nuestros caminos de atención dedicados a preservar la independencia, la dignidad y la tranquilidad.",
              seniorsTitle: "Adultos Mayores",
              seniorsDesc:
                "Apoyando la seguridad, independencia, recuperación y calidad de vida en el hogar a través de asistencia especializada y rutinas personalizadas.",
              veteransTitle: "Veteranos",
              veteransDesc:
                "Atención respetuosa en el hogar para veteranos y familiares elegibles, coordinada con VA Community Care.",
              disabilitiesTitle: "Adultos con Discapacidades",
              disabilitiesDesc:
                "Apoyo centrado en la persona que promueve la dignidad, la independencia diaria y asistencia personalizada estructurada según necesidades únicas.",
              pediatricTitle: "Servicios Pediátricos",
              pediatricDesc:
                "Cuidado de relevo y asistencia en el hogar para niños con necesidades médicas o discapacidades. Aceptamos STAR Kids, STAR y CHIP, además de pago privado.",
              trustedBadge: "De Confianza",
              personalizedBadge: "Personalizado",
              requestConsultation: "Solicitar consulta",
              vaIntegration: "Integración de Recursos Oficiales de VA",
              customSupport: "Apoyo Diario Personalizado",
              explorePediatric: "Explorar Servicios Pediátricos",
            },
          },
        },
      ],
    },

    // ==================== INSURANCE & PAYMENT ====================
    {
      slug: "insurance-payment-options",
      route: "/insurance-payment-options",
      category: "core",
      title: { en: "Insurance & Payment Options", es: "Seguros y Opciones de Pago" },
      seo: { en: PAGES.insurance.en, es: PAGES.insurance.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Insurance & Payment Page Content",
          order: 0,
          visible: true,
          data: {
            en: {
              title: "Insurance and payment options",
              intro: `${siteConfig.name} works with Medicare, Texas Medicaid, the VA, and private payment. Our team verifies your coverage and handles authorizations before care begins, so you don't have to figure this out on your own.`,
              call: "Call",
              contact: "Contact our team",
              handleTitle: "What we handle for you",
              handle: [
                "We check your insurance eligibility directly.",
                "Prior authorizations are handled before care begins.",
                "Not sure what you have? Call us and we'll check for you.",
              ],
              glanceTitle: "Four ways to pay for care",
              medicareTitle: "Medicare-certified home health",
              medicareBody:
                "We are a Medicare-certified home health agency. Medicare covers skilled care at home: nursing, physical therapy, occupational therapy, speech therapy, medical social services, and home health aide visits ordered as part of your plan of care.",
              medicareCallout:
                "To receive care from us, you need both Medicare Part A and Part B. We are not able to accept Part A alone or Part B alone.",
              medicareNote:
                "Coverage is subject to eligibility and documented medical necessity, and your physician must order the services.",
              medicaidTitle: "Texas Medicaid managed care and traditional programs",
              medicaidBody:
                "We are licensed for all four Texas Medicaid managed care programs (STAR+PLUS, STAR, STAR Kids, and CHIP) as well as the traditional state programs. Whether we can serve you depends on your program, your plan, and your county, so the fastest way to find out is to call us and read the front of your card.",
              plansHeading: "Texas Medicaid health plans we accept",
              traditionalTitle: "Traditional Texas Medicaid",
              traditional:
                "We also serve members under the HHSC-administered programs, including Primary Home Care and Community Attendant Services: attendant care for people who need help with daily activities and who are not enrolled in managed care.",
            },
            es: {
              title: "Opciones de seguro y pago",
              intro: `${siteConfig.name} trabaja con Medicare, Medicaid de Texas, el VA y pago privado. Nuestro equipo verifica su cobertura y gestiona las autorizaciones antes de comenzar la atención.`,
              call: "Llamar",
              contact: "Contacte a nuestro equipo",
              handleTitle: "Lo que gestionamos por usted",
              handle: [
                "Verificamos directamente su elegibilidad de seguro.",
                "Gestionamos las autorizaciones previas antes de comenzar la atención.",
                "¿No está seguro de su cobertura? Llámenos y la verificamos por usted.",
              ],
              glanceTitle: "Cuatro formas de pagar por la atención",
              medicareTitle: "Salud en el hogar certificada por Medicare",
              medicareBody:
                "Somos una agencia certificada por Medicare. Medicare cubre la atención especializada en el hogar: enfermería, terapia física, ocupacional y del habla, servicios sociales médicos y visitas de auxiliares.",
              medicareCallout:
                "Para recibir atención con nosotros, necesita tanto la Parte A como la Parte B de Medicare. No podemos aceptar solo la Parte A ni solo la Parte B.",
              medicareNote:
                "La cobertura está sujeta a elegibilidad y necesidad médica documentada, y su médico debe ordenar los servicios.",
              medicaidTitle: "Medicaid de Texas administrado y programas tradicionales",
              medicaidBody:
                "Tenemos licencia para los cuatro programas de atención administrada de Medicaid de Texas (STAR+PLUS, STAR, STAR Kids y CHIP) así como los programas estatales tradicionales.",
              plansHeading: "Planes de salud de Medicaid de Texas que aceptamos",
              traditionalTitle: "Medicaid tradicional de Texas",
              traditional:
                "También atendemos a miembros bajo los programas administrados por HHSC, incluidos Primary Home Care y Community Attendant Services.",
            },
          },
        },
      ],
    },

    // ==================== SERVICE AREA & CITIES ====================
    {
      slug: "service-area",
      route: "/service-area",
      category: "locations",
      title: { en: "Service Area (DFW Counties)", es: "Área de Servicio (Condados DFW)" },
      seo: { en: PAGES.serviceArea.en, es: PAGES.serviceArea.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Service Area Content",
          order: 0,
          visible: true,
          data: {
            en: {
              badge: "Service area",
              h1: "Home Health Care Across the Dallas–Fort Worth Metroplex",
              intro:
                "One Community Home Health serves clients across eight North Texas counties. Our nurses, therapists, and aides travel to you — at home, in an assisted living community, or wherever you are recovering.",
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
              badge: "Área de servicio",
              h1: "Atención médica en el hogar en todo el Metroplex de Dallas–Fort Worth",
              intro:
                "One Community Home Health atiende a clientes en ocho condados del norte de Texas. Nuestras enfermeras, terapeutas y asistentes van a donde usted está: en casa, en una comunidad de vida asistida o dondequiera que se esté recuperando.",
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
          },
        },
      ],
    },
    {
      slug: "home-health-care",
      route: "/home-health-care/dallas",
      category: "locations",
      title: { en: "City Landing Pages (12 DFW Cities)", es: "Páginas de Ciudades (12 Ciudades DFW)" },
      seo: { en: PAGES.cityDallas.en, es: PAGES.cityDallas.es },
      status: "published",
      sections: Object.entries(CITY_CONTENT).map(([citySlug, cityData], idx) => ({
        id: citySlug,
        type: "city-copy",
        label: `City: ${citySlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
        order: idx,
        visible: true,
        data: {
          en: {
            p1: cityData.en.p1,
            p2: cityData.en.p2,
            p3: cityData.en.p3,
            hospitals: cityData.hospitals,
            neighbors: cityData.neighbors,
          },
          es: {
            p1: cityData.es.p1,
            p2: cityData.es.p2,
            p3: cityData.es.p3,
            hospitals: cityData.hospitals,
            neighbors: cityData.neighbors,
          },
        },
      })),
    },

    // ==================== REQUEST CARE, CONTACT, REFERRALS ====================
    {
      slug: "request-care",
      route: "/request-care",
      category: "core",
      title: { en: "Request Care", es: "Solicitar Atención" },
      seo: { en: PAGES.requestCare.en, es: PAGES.requestCare.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Request Care Inquiry Content",
          order: 0,
          visible: true,
          data: {
            en: {
              badge: "Client Inquiry Form",
              title: "Request care or ask a question",
              subtitle:
                "Fill out the secure form below and a member of our intake team will call you within one business day.",
              nextTitle: "What happens next",
              next1Title: "You send the form",
              next1Desc: "Tell us who needs care and how to reach you.",
              next2Title: "We call you",
              next2Desc: "Our intake team calls within one business day.",
              next3Title: "We talk through options",
              next3Desc: "We go over the care that fits and the next steps.",
              needNow: "Need to talk to someone now?",
              hours: "Monday–Friday, 9:00 a.m.–5:00 p.m.",
            },
            es: {
              badge: "Solicitud de Atención",
              title: "Solicitar atención domiciliaria",
              subtitle:
                "Complete el formulario seguro a continuación y un miembro de nuestro equipo se comunicará con usted dentro de un día hábil.",
              nextTitle: "Qué sigue",
              next1Title: "Usted envía el formulario",
              next1Desc: "Díganos quién necesita atención y cómo contactarle.",
              next2Title: "Le llamamos",
              next2Desc: "Nuestro equipo de admisiones le llama dentro de un día hábil.",
              next3Title: "Hablamos de las opciones",
              next3Desc: "Revisamos la atención adecuada y los próximos pasos.",
              needNow: "¿Necesita hablar con alguien ahora?",
              hours: "Lunes a viernes, 9:00 a.m.–5:00 p.m.",
            },
          },
        },
      ],
    },
    {
      slug: "contact",
      route: "/contact",
      category: "core",
      title: { en: "Contact Us", es: "Contáctenos" },
      seo: { en: PAGES.contact.en, es: PAGES.contact.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Contact Page Content",
          order: 0,
          visible: true,
          data: {
            en: contactJson.en as Record<string, unknown>,
            es: contactJson.es as Record<string, unknown>,
          },
        },
      ],
    },
    {
      slug: "referrals",
      route: "/referrals",
      category: "core",
      title: { en: "Patient Referrals", es: "Referencias de Pacientes" },
      seo: { en: PAGES.referrals.en, es: PAGES.referrals.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Referrals Page Content",
          order: 0,
          visible: true,
          data: {
            en: referralsJson.en as Record<string, unknown>,
            es: referralsJson.es as Record<string, unknown>,
          },
        },
      ],
    },

    // ==================== RESOURCES & CAREERS ====================
    {
      slug: "resources",
      route: "/resources",
      category: "resources",
      title: { en: "Client & Family Resources", es: "Recursos para Clientes y Familias" },
      seo: { en: PAGES.resources.en, es: PAGES.resources.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Resources & FAQs",
          order: 0,
          visible: true,
          data: {
            en: resourcesJson.en as Record<string, unknown>,
            es: resourcesJson.es as Record<string, unknown>,
          },
        },
      ],
    },
    {
      slug: "resources/rides-to-medical-appointments",
      route: "/resources/rides-to-medical-appointments",
      category: "resources",
      title: { en: "Rides to Medical Appointments", es: "Transporte a Citas Médicas" },
      seo: { en: PAGES.rides.en, es: PAGES.rides.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Transportation Data",
          order: 0,
          visible: true,
          data: {
            en: transportationJson as unknown as Record<string, unknown>,
            es: transportationJson as unknown as Record<string, unknown>,
          },
        },
      ],
    },
    {
      slug: "employee-resources",
      route: "/employee-resources",
      category: "resources",
      title: { en: "Employee Resources", es: "Recursos para Empleados" },
      seo: { en: PAGES.employeeResources.en, es: PAGES.employeeResources.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Employee Portal & Guides",
          order: 0,
          visible: true,
          data: {
            en: employeeResourcesJson.en as Record<string, unknown>,
            es: employeeResourcesJson.es as Record<string, unknown>,
          },
        },
      ],
    },
    {
      slug: "employee-resources/evv",
      route: "/employee-resources/evv",
      category: "resources",
      title: { en: "EVV Clock-In Help", es: "Ayuda con EVV" },
      seo: { en: PAGES.evv.en, es: PAGES.evv.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "EVV Help Content",
          order: 0,
          visible: true,
          data: {
            en: {
              badge: "EVV Clock-In Help",
              title: "EVV Clock-In & Clock-Out Help",
              subtitle:
                "Every visit has to be clocked in and out through EVV. If it isn't recorded, the visit may not be paid. There are three ways to clock in and out. Use the one your coordinator set up for your case.",
              btnMobile: "Mobile App",
              btnFob: "FOB Device",
              btnPhone: "Call in by Phone",
              urgentBanner: "Having trouble right now? Call the office at ",
              urgentTime:
                "Monday–Friday 9:00 a.m.–5:00 p.m. Do not leave the visit unrecorded — call us.",
            },
            es: {
              badge: "Ayuda con EVV",
              title: "Ayuda para registrar entrada y salida en EVV",
              subtitle:
                "Cada visita debe registrarse mediante EVV. Si no se registra, es posible que la visita no se pague. Existen tres maneras de registrar su entrada y salida.",
              btnMobile: "Aplicación Móvil",
              btnFob: "Dispositivo FOB",
              btnPhone: "Llamar por Teléfono",
              urgentBanner: "¿Tiene problemas ahora mismo? Llame a la oficina al ",
              urgentTime:
                "Lunes a viernes de 9:00 a.m. a 5:00 p.m. No deje la visita sin registrar: llámenos.",
            },
          },
        },
      ],
    },
    {
      slug: "careers",
      route: "/careers",
      category: "resources",
      title: { en: "Careers & Hiring", es: "Empleos y Contrataciones" },
      seo: { en: PAGES.careers.en, es: PAGES.careers.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Careers Content",
          order: 0,
          visible: true,
          data: {
            en: careersJson.en as Record<string, unknown>,
            es: careersJson.es as Record<string, unknown>,
          },
        },
      ],
    },
    {
      slug: "careers/cna-home-health-aide-application",
      route: "/careers/cna-home-health-aide-application",
      category: "resources",
      title: { en: "CNA / Home Health Aide Application", es: "Solicitud de CNA / Asistente" },
      seo: { en: PAGES.cnaApplication.en, es: PAGES.cnaApplication.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "CNA Application Content",
          order: 0,
          visible: true,
          data: {
            en: cnaAppJson.en as Record<string, unknown>,
            es: cnaAppJson.es as Record<string, unknown>,
          },
        },
      ],
    },

    // ==================== ALL 19 SERVICE PAGES ====================
    servicePageBlueprint("services/skilled-nursing", "skilledNursing", "Skilled Nursing", "Enfermería Especializada", skilledNursingJson),
    servicePageBlueprint("services/physical-therapy", "physicalTherapy", "Physical Therapy", "Fisioterapia", physicalTherapyJson),
    servicePageBlueprint("services/occupational-therapy", "occupationalTherapy", "Occupational Therapy", "Terapia Ocupacional", occupationalTherapyJson),
    servicePageBlueprint("services/speech-therapy", "speechTherapy", "Speech Therapy", "Terapia del Habla", speechTherapyJson),
    servicePageBlueprint("services/home-health-aide", "homeHealthAide", "Home Health Aide", "Asistente de Salud en el Hogar", homeHealthAideJson),
    servicePageBlueprint("services/medical-social-services", "medicalSocial", "Medical Social Services", "Servicios Sociales Médicos", medicalSocialServicesJson),
    servicePageBlueprint("services/wound-care", "woundCare", "Wound Care", "Cuidado de Heridas", woundCareJson),
    servicePageBlueprint("services/chronic-disease-management", "chronicDisease", "Chronic Disease Management", "Manejo de Enfermedades Crónicas", chronicDiseaseJson),
    servicePageBlueprint("services/medication-management", "medicationManagement", "Medication Management", "Gestión de Medicamentos", medicationManagementJson),
    servicePageBlueprint("services/post-surgical-care", "postSurgical", "Post-Surgical Care", "Cuidado Post-Quirúrgico", postSurgicalJson),
    servicePageBlueprint("services/fall-prevention", "fallPrevention", "Fall Prevention", "Prevención de Caídas", fallPreventionJson),
    servicePageBlueprint("services/companion-care", "companionCare", "Companion Care", "Cuidado de Acompañamiento", companionCareJson),
    servicePageBlueprint("services/respite-care", "respiteCare", "Respite Care", "Cuidado de Relevo", respiteCareJson),
    servicePageBlueprint("services/daily-lifestyle-support", "dailyLifestyle", "Daily Lifestyle Support", "Apoyo Diario de Estilo de Vida", dailyLifestyleJson),
    servicePageBlueprint("services/veteran-care", "veteranCare", "Veteran Care", "Cuidado para Veteranos", veteranCareJson),
    servicePageBlueprint("services/veteran-care/aid-and-attendance", "aidAndAttendance", "VA Aid & Attendance", "Ayuda y Asistencia de VA", aidAndAttendanceJson),
    servicePageBlueprint("services/adults-with-disabilities", "adultsWithDisabilities", "Adults with Disabilities", "Adultos con Discapacidades", adultsWithDisabilitiesJson),
    servicePageBlueprint("services/pediatric-services", "pediatric", "Pediatric Services", "Servicios Pediátricos", pediatricServicesJson),
    {
      slug: "services/get-paid-to-care-for-a-loved-one",
      route: "/services/get-paid-to-care-for-a-loved-one",
      category: "services",
      title: { en: "Get Paid to Care for a Loved One", es: "Gane Dinero por Cuidar a un Ser Querido" },
      seo: { en: PAGES.getPaidToCare.en, es: PAGES.getPaidToCare.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Family Caregiver Program Content",
          order: 0,
          visible: true,
          data: {
            en: {
              eyebrow: "Family caregiver program",
              heading: "Get paid to care for someone you love",
              subtitle:
                "If you are already caring for a family member or friend, Texas Medicaid may be able to pay you for it.",
              ctaCall: "Call (972) 325-1598, ext. 1",
              ctaAssessment: "Request assessment",
              asideTitle: "We handle the paperwork",
              weHandle: [
                "Hiring paperwork",
                "Training",
                "Payroll",
                "The state's visit-tracking requirements",
              ],
            },
            es: {
              eyebrow: "Programa de cuidadores familiares",
              heading: "Gane dinero por cuidar a alguien que ama",
              subtitle:
                "Si ya cuida a un familiar o amigo, Medicaid de Texas puede pagarle por ello.",
              ctaCall: "Llamar al (972) 325-1598, ext. 1",
              ctaAssessment: "Solicitar evaluación",
              asideTitle: "Nosotros manejamos el papeleo",
              weHandle: [
                "Papeleo de contratación",
                "Capacitación",
                "Nómina",
                "Requisitos de seguimiento de visitas del estado",
              ],
            },
          },
        },
      ],
    },
    {
      slug: "services/personal-attendant-services",
      route: "/services/personal-attendant-services",
      category: "services",
      title: { en: "Personal Attendant Services", es: "Servicios de Asistencia Personal" },
      seo: { en: PAGES.personalAttendant.en, es: PAGES.personalAttendant.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "locale-bundle",
          label: "Personal Attendant Services Content",
          order: 0,
          visible: true,
          data: {
            en: {
              badge: "Personal Attendant Services",
              heading: "Help at home with everyday living",
              subtitle:
                "Personal care, household support, companionship, and respite for seniors and adults with disabilities across 8 North Texas counties.",
              ctaCall: "Call (972) 325-1598, ext. 1",
              ctaRequest: "Request care",
            },
            es: {
              badge: "Servicios de Asistencia Personal",
              heading: "Ayuda en casa con la vida diaria",
              subtitle:
                "Cuidado personal, apoyo en el hogar, compañía y respiro para adultos mayores y adultos con discapacidades en 8 condados del norte de Texas.",
              ctaCall: "Llamar al (972) 325-1598, ext. 1",
              ctaRequest: "Solicitar atención",
            },
          },
        },
      ],
    },

    // ==================== 5 LEGAL PAGES ====================
    {
      slug: "privacy-policy",
      route: "/privacy-policy",
      category: "legal",
      title: { en: "Privacy Policy", es: "Política de Privacidad" },
      seo: { en: PAGES.privacy.en, es: PAGES.privacy.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "legal-page",
          label: "Privacy Policy Header & Summary",
          order: 0,
          visible: true,
          data: {
            en: {
              title: "Privacy Policy",
              summary:
                "Learn how One Community Home Health collects, uses, and protects your website and inquiry information.",
            },
            es: {
              title: "Política de Privacidad",
              summary:
                "Conozca cómo One Community Home Health recopila, usa y protege su información.",
            },
          },
        },
      ],
    },
    {
      slug: "terms-of-service",
      route: "/terms-of-service",
      category: "legal",
      title: { en: "Terms of Service", es: "Términos de Servicio" },
      seo: { en: PAGES.terms.en, es: PAGES.terms.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "legal-page",
          label: "Terms of Service Header & Summary",
          order: 0,
          visible: true,
          data: {
            en: {
              title: "Terms of Service",
              summary:
                "Terms governing your use of the One Community Home Health website and SMS communications.",
            },
            es: {
              title: "Términos de Servicio",
              summary:
                "Términos que rigen el uso del sitio web y las comunicaciones SMS de One Community Home Health.",
            },
          },
        },
      ],
    },
    {
      slug: "accessibility",
      route: "/accessibility",
      category: "legal",
      title: { en: "Accessibility Statement", es: "Declaración de Accesibilidad" },
      seo: { en: PAGES.accessibility.en, es: PAGES.accessibility.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "legal-page",
          label: "Accessibility Statement",
          order: 0,
          visible: true,
          data: {
            en: {
              title: "Accessibility Statement",
              summary:
                "Our commitment to making One Community Home Health accessible to all visitors and clients.",
            },
            es: {
              title: "Declaración de Accesibilidad",
              summary:
                "Nuestro compromiso de hacer que One Community Home Health sea accesible para todos.",
            },
          },
        },
      ],
    },
    {
      slug: "nondiscrimination",
      route: "/nondiscrimination",
      category: "legal",
      title: { en: "Nondiscrimination Notice", es: "Aviso de No Discriminación" },
      seo: { en: PAGES.nondiscrimination.en, es: PAGES.nondiscrimination.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "legal-page",
          label: "Nondiscrimination Notice",
          order: 0,
          visible: true,
          data: {
            en: {
              title: "Nondiscrimination Notice",
              summary:
                "One Community Home Health complies with applicable Federal civil rights laws and does not discriminate.",
            },
            es: {
              title: "Aviso de No Discriminación",
              summary:
                "One Community Home Health cumple con las leyes federales de derechos civiles aplicables.",
            },
          },
        },
      ],
    },
    {
      slug: "notice-of-privacy-practices",
      route: "/notice-of-privacy-practices",
      category: "legal",
      title: { en: "Notice of Privacy Practices (HIPAA)", es: "Aviso de Prácticas de Privacidad (HIPAA)" },
      seo: { en: PAGES.noticeOfPrivacyPractices.en, es: PAGES.noticeOfPrivacyPractices.es },
      status: "published",
      sections: [
        {
          id: "main",
          type: "legal-page",
          label: "HIPAA Notice of Privacy Practices",
          order: 0,
          visible: true,
          data: {
            en: {
              title: "Notice of Privacy Practices",
              summary:
                "HIPAA Notice describing how medical information about you may be used and disclosed.",
            },
            es: {
              title: "Aviso de Prácticas de Privacidad",
              summary:
                "Aviso HIPAA que describe cómo se puede usar y divulgar su información médica.",
            },
          },
        },
      ],
    },
  ];

  return pages;
}
