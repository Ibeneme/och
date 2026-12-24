"use client";

import { ChevronRight, HeartHandshake, Stethoscope, type LucideIcon } from "lucide-react";
import { Band, Button, CallButton, Disc, SmartLink } from "@/src/components/ui";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";

export interface ServiceCardItem {
  title: string;
  description: string;
  href?: string;
}

export const defaultCore = {
  en: {
    heading: "Comprehensive care built around your independence",
    subheading:
      "A full range of skilled care and attendant & personal care services delivered with compassion, expertise, and unwavering dedication.",
    clinicalTabLabel: "Skilled care",
    specialtyTabLabel: "Attendant & personal care",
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
    heading: "Cuidado integral construido en torno a su independencia",
    subheading:
      "Una gama completa de cuidado especializado y servicios de asistente y cuidado personal brindados con compasión, experiencia y dedicación inquebrantable.",
    clinicalTabLabel: "Cuidado especializado",
    specialtyTabLabel: "Asistente y cuidado personal",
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

function ServiceList({
  title,
  icon,
  gold,
  services,
}: {
  title: string;
  icon: LucideIcon;
  gold?: boolean;
  services: ServiceCardItem[];
}) {
  return (
    <div className={`panel ${gold ? "panel-gold" : ""}`}>
      <h3 className="mb-4 flex items-center gap-4 text-[1.75rem]">
        <Disc icon={icon} />
        {title}
      </h3>
      <ul className="linklist">
        {services.map((s, i) => (
          <li key={`${s.title}-${i}`}>
            <SmartLink href={s.href || "/request-care"}>
              <h4>{s.title}</h4>
              <span>{s.description}</span>
              <ChevronRight size={24} aria-hidden />
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CoreServicesPage() {
  const site = useSiteIdentity();
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "core-services",
    defaultCore
  );

  if (!visible) return null;

  const list = (v: unknown) => (Array.isArray(v) ? (v as ServiceCardItem[]) : []);

  return (
    <div data-cms-section={sectionKey}>
      <section id="services" className="pb-14 md:pb-20">
        <div className="wrap">
          <h2>{t.heading}</h2>
          <p className="lead">{t.subheading}</p>
          <div className="cols-2 items-start">
            <ServiceList
              title={t.clinicalTabLabel}
              icon={Stethoscope}
              services={list(t.skilledServices)}
            />
            <ServiceList
              title={t.specialtyTabLabel}
              icon={HeartHandshake}
              services={list(t.attendantServices)}
              gold
            />
          </div>
        </div>
      </section>
      <Band title={t.bannerHeading} text={t.bannerDesc}>
        <Button href={t.bannerBtnHref}>{t.bannerBtn}</Button>
        <CallButton href={`tel:${site.intakePhoneTel}`}>{site.intakePhone}</CallButton>
      </Band>
    </div>
  );
}
