"use client";

import { useRef, useState } from "react";
import Link from "@/src/components/LocaleLink";
import {
  Stethoscope,
  Activity,
  Hand,
  MessageCircle,
  Heart,
  UserCheck,
  Bandage,
  Pill,
  Hospital,
  Home,
  Coffee,
  Clock,
  Sparkles,
  Wallet,
  Medal,
  Accessibility,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { useCmsSection } from "@/src/context/CmsContext";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading =
  "ohh-serif font-bold leading-tight tracking-tight text-[#07162C]";
const card = "rounded-3xl border border-[#07162C]/10 bg-white p-6 sm:p-8";

const SKILLED_ICONS = [
  Stethoscope,
  Activity,
  Hand,
  MessageCircle,
  Heart,
  UserCheck,
  Bandage,
  Pill,
  Hospital,
  Home,
];

const ATTENDANT_ICONS = [
  Coffee,
  Clock,
  Sparkles,
  Medal,
  Accessibility,
];

/** Icon for each attendant card by the page it links to (position is only the fallback). */
const ATTENDANT_ICON_BY_HREF: Record<string, typeof Coffee> = {
  "/services/personal-attendant-services": Hand,
  "/services/get-paid-to-care-for-a-loved-one": Wallet,
  "/services/companion-care": Coffee,
  "/services/respite-care": Clock,
  "/services/daily-lifestyle-support": Sparkles,
  "/services/veteran-care": Medal,
  "/services/adults-with-disabilities": Accessibility,
};

interface ServiceCardItem {
  title: string;
  description: string;
  href?: string;
}

const defaultCore = {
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
    ] as ServiceCardItem[],
    attendantServices: [
      { title: "Personal Attendant Services", description: "Hands-on help with bathing, dressing, meals, and getting around safely at home.", href: "/services/personal-attendant-services" },
      { title: "Get Paid to Care for a Loved One", description: "A family member or friend may be able to be hired and paid as the attendant.", href: "/services/get-paid-to-care-for-a-loved-one" },
      { title: "Companion Care", description: "Friendly presence and engagement to reduce isolation and support emotional wellbeing.", href: "/services/companion-care" },
      { title: "Respite Care", description: "Temporary relief for family caregivers while ensuring continuous, reliable support.", href: "/services/respite-care" },
      { title: "Daily Lifestyle Support", description: "Assistance with routines, light household tasks, and maintaining independence at home.", href: "/services/daily-lifestyle-support" },
      { title: "Veteran Care", description: "Respectful, specialized support tailored for veterans and coordinated with available benefits.", href: "/services/veteran-care" },
      { title: "Adults with Disabilities", description: "Person-centered care that promotes dignity, autonomy, and individualized daily support.", href: "/services/adults-with-disabilities" },
    ] as ServiceCardItem[],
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
    ] as ServiceCardItem[],
    attendantServices: [
      { title: "Servicios de Asistencia Personal", description: "Ayuda práctica para bañarse, vestirse, comer y moverse con seguridad en casa.", href: "/services/personal-attendant-services" },
      { title: "Reciba un Pago por Cuidar a un Ser Querido", description: "Un familiar o amigo puede ser contratado y recibir pago como asistente.", href: "/services/get-paid-to-care-for-a-loved-one" },
      { title: "Cuidado de Compañía", description: "Presencia amigable y compromiso para reducir el aislamiento y apoyar el bienestar emocional.", href: "/services/companion-care" },
      { title: "Cuidado de Respiro", description: "Alivio temporal para los cuidadores familiares asegurando un apoyo continuo y confiable.", href: "/services/respite-care" },
      { title: "Apoyo Diario de Estilo de Vida", description: "Asistencia con rutinas, tareas domésticas ligeras y mantenimiento de la independencia en el hogar.", href: "/services/daily-lifestyle-support" },
      { title: "Cuidado para Veteranos", description: "Apoyo respetuoso y especializado adaptado para veteranos y coordinado con los beneficios disponibles.", href: "/services/veteran-care" },
      { title: "Adultos con Discapacidades", description: "Cuidado centrado en la persona que promueve la dignidad, autonomía y apoyo diario individualizado.", href: "/services/adults-with-disabilities" },
    ] as ServiceCardItem[],
  },
};

export default function CoreServicesPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<"skilled" | "attendant">("skilled");
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "core-services",
    defaultCore
  );

  if (!visible) return null;

  const skilledServices: ServiceCardItem[] = Array.isArray(t.skilledServices)
    ? t.skilledServices
    : [];
  const attendantServices: ServiceCardItem[] = Array.isArray(t.attendantServices)
    ? t.attendantServices
    : [];
  const serviceTabs = [
    { tab: "skilled", services: skilledServices },
    { tab: "attendant", services: attendantServices },
  ] as const;

  return (
    <section
      ref={pageRef}
      data-cms-section={sectionKey}
      className="min-h-screen bg-[#F4F4F2] px-4 pt-20 text-[#07162C] sm:pt-28 sm:px-6 lg:px-8 overflow-x-hidden will-change-transform pb-24"
    >
      <div className={wrap}>
        <div className="sp-header mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07162C] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#996515] animate-pulse" />
            {t.eyebrow}
          </span>
          <h2 className={`${heading} mb-6 text-4xl sm:text-5xl lg:text-6xl`}>
            {t.heading} <span className="text-[#996515]">.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#07162C]/70 sm:text-base">
            {t.subheading}
          </p>
        </div>

        <div className="mb-12 flex justify-center">
          <div className="inline-flex rounded-full border border-[#07162C]/10 bg-[#E9EAE5] p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("skilled")}
              className={`rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "skilled"
                  ? "bg-[#07162C] text-[#E4B95A] shadow-sm"
                  : "text-[#07162C]/75 hover:text-[#07162C]"
              }`}
            >
              {t.clinicalTabLabel} ({skilledServices.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("attendant")}
              className={`rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "attendant"
                  ? "bg-[#07162C] text-[#E4B95A] shadow-sm"
                  : "text-[#07162C]/75 hover:text-[#07162C]"
              }`}
            >
              {t.specialtyTabLabel} ({attendantServices.length})
            </button>
          </div>
        </div>

        {/* Both lists stay in the page source, so search engines and AI tools see every service. */}
        {serviceTabs.map(({ tab, services }) => (
          <div
            key={tab}
            hidden={activeTab !== tab}
            className="sp-grid mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service, idx) => {
              const Icon =
                tab === "skilled"
                  ? SKILLED_ICONS[idx % SKILLED_ICONS.length]
                  : (service.href && ATTENDANT_ICON_BY_HREF[service.href]) ||
                    ATTENDANT_ICONS[idx % ATTENDANT_ICONS.length];
              const inner = (
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="mb-6 flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#07162C] text-[#E4B95A]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <span className="rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#07162C]/70">
                        {tab === "skilled"
                          ? t.clinicalBadge
                          : t.specialtyBadge}
                      </span>
                    </div>
                    <h3 className="ohh-serif mb-2.5 text-xl font-medium text-[#07162C]">
                      {service.title}
                    </h3>
                    <p className="mb-6 text-sm leading-relaxed text-[#07162C]/70">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#07162C]/10 pt-4 text-xs font-bold uppercase tracking-wider text-[#07162C]">
                    <span>{t.learnMore}</span>
                    <ArrowRight className="h-4 w-4 text-[#996515]" />
                  </div>
                </div>
              );

              return service.href ? (
                <Link
                  key={`${service.title}-${idx}`}
                  href={service.href}
                  className={`${card} block transition-colors hover:border-[#07162C]/30`}
                >
                  {inner}
                </Link>
              ) : (
                <div key={`${service.title}-${idx}`} className={card}>
                  {inner}
                </div>
              );
            })}
          </div>
        ))}

        <div className="relative overflow-hidden rounded-3xl bg-[#07162C] p-8 text-white sm:p-12">
          <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-[#E4B95A]/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E4B95A] mb-4">
              {t.bannerTag}
            </span>
            <h2 className={`${heading} mb-4 text-2xl text-white sm:text-3xl`}>
              {t.bannerHeading}
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-white/75 sm:text-base">
              {t.bannerDesc}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={t.bannerBtnHref || "/request-care"}
                className="inline-flex items-center gap-2 rounded-full border border-[#E4B95A] bg-[#E4B95A] px-7 py-3.5 text-sm font-semibold text-[#07162C] transition-colors hover:bg-[#EDC878]"
              >
                <PhoneCall className="h-4 w-4" /> {t.bannerBtn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
