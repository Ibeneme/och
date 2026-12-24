"use client";

import {
  Band,
  Button,
  CallButton,
  Checks,
  PageHero,
  Photo,
  SmartLink,
} from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";

const DEFAULT_COPY = {
  en: {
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
    learnMore: "Learn more",
    callBtn: "Call (972) 325-1598",
    contactBtn: "Contact our team",
    commitmentTitle: "Our commitment to you",
    commitmentSub: "Dedicated client-first philosophy",
    commitPoints: [
      "Individualized care plans tailored to unique life stages",
      "Direct collaboration with families and physicians",
      "Focus on safety, independence, and dignity at home",
    ],
    pathwayHeading: "Four populations we support",
    pathwaySub:
      "Specialized in-home programs built around the unique needs of the people and families we serve across North Texas.",
    detailHeading: "Care built around real lives",
    pediatricHeading: "Pediatric Home Health Services",
    pediatricPoints: [
      "Family-centered care planning",
      "Support for children with complex needs",
      "Coordination with pediatric providers",
    ],
    pediatricBtn: "Explore pediatric services",
    transitionTitle: "Also supporting post-hospital recovery",
    transitionDesc:
      "Across all populations, our teams help clients transition safely from hospital to home — with skilled nursing, therapy coordination, medication education, and close communication with physicians to reduce readmission risk.",
    transitionBtn: "Talk to our team",
  },
  es: {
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
    learnMore: "Más información",
    callBtn: "Llamar al (972) 325-1598",
    contactBtn: "Contactar a nuestro equipo",
    commitmentTitle: "Nuestro compromiso con usted",
    commitmentSub: "Filosofía dedicada a poner al cliente primero",
    commitPoints: [
      "Planes de atención individualizados adaptados a cada etapa de la vida",
      "Colaboración directa con familias y médicos",
      "Enfoque en la seguridad, independencia y dignidad en casa",
    ],
    pathwayHeading: "Cuatro poblaciones a las que apoyamos",
    pathwaySub:
      "Programas especializados en el hogar construidos en torno a las necesidades únicas de las personas y familias a las que servimos en el norte de Texas.",
    detailHeading: "Cuidado construido en torno a vidas reales",
    pediatricHeading: "Servicios de Salud en el Hogar Pediátrico",
    pediatricPoints: [
      "Planificación de atención centrada en la familia",
      "Apoyo para niños con necesidades complejas",
      "Coordinación con proveedores pediátricos",
    ],
    pediatricBtn: "Explorar servicios pediátricos",
    transitionTitle: "También apoyando la recuperación post-hospitalaria",
    transitionDesc:
      "En todas las poblaciones, nuestros equipos ayudan a los clientes a hacer una transición segura del hospital al hogar — con enfermería especializada, coordinación de terapias y educación sobre medicamentos.",
    transitionBtn: "Hable con nuestro equipo",
  },
};

export default function WhoWeServePage() {
  const { language } = useLanguage();
  const { data: t, sectionKey } = useCmsSection("who-we-serve", "main", DEFAULT_COPY);

  const pathways = [
    {
      title: t.seniorsTitle,
      desc: t.seniorsDesc,
      photo: "/images/home_e.jpg",
      href: "#support-0",
    },
    {
      title: t.veteransTitle,
      desc: t.veteransDesc,
      photo: "/images/home_b.jpg",
      href: "/services/veteran-care",
    },
    {
      title: t.disabilitiesTitle,
      desc: t.disabilitiesDesc,
      photo: "/images/home_c.jpg",
      href: "/services/personal-attendant-services",
    },
    {
      title: t.pediatricTitle,
      desc: t.pediatricDesc,
      photo: "/images/paediatric-care.jpg",
      href: "/services/pediatric-services",
    },
  ];

  const detailSections = [
    {
      title:
        language === "es"
          ? "Adultos Mayores y Seniors (65+)"
          : "Older Adults & Seniors (65+)",
      desc:
        language === "es"
          ? "Diseñado para ayudar a los adultos mayores a mantener su independencia y dignidad en casa. Apoyamos las rutinas diarias, movilidad, monitoreo de condiciones crónicas y gestión de medicamentos."
          : "Designed to help seniors maintain independence and dignity at home. We support daily routines, mobility, chronic condition monitoring, and medication management.",
      meta: [
        language === "es"
          ? "Apoyo certificado por Medicare"
          : "Medicare-certified support",
        "DFW Metroplex",
      ],
      points:
        language === "es"
          ? [
              "Evaluaciones de prevención de caídas y seguridad en el hogar",
              "Asistencia con actividades de la vida diaria (ADLs)",
              "Compañía y participación social",
              "Recordatorios de medicamentos y coordinación con médicos",
            ]
          : [
              "Fall prevention and home safety evaluations",
              "Assistance with activities of daily living (ADLs)",
              "Companionship and social engagement",
              "Medication reminders and coordination with physicians",
            ],
    },
    {
      title:
        language === "es"
          ? "Veteranos y Familias Militares"
          : "Veterans & Military Families",
      desc:
        language === "es"
          ? "Servimos con orgullo a quienes sirvieron a nuestro país. A través de las vías de atención comunitaria de VA, ayudamos a los veteranos a acceder a atención domiciliaria confiable."
          : "We proudly serve those who served our country. Through VA Community Care pathways, we help veterans access reliable in-home care tailored to their needs.",
      meta: [
        "VA Community Care",
        language === "es"
          ? "Apoyo de autorización previa"
          : "Prior auth support",
      ],
      points:
        language === "es"
          ? [
              "Apoyo de autorización para la Red de Atención Comunitaria de VA",
              "Asistencia domiciliaria respetuosa y confiable para familias",
            ]
          : [
              "VA Community Care Network authorization support",
              "Respectful, dependable home assistance for families",
            ],
    },
    {
      title:
        language === "es"
          ? "Adultos con Discapacidades"
          : "Adults with Disabilities",
      desc:
        language === "es"
          ? "Apoyamos a adultos con discapacidades físicas o del desarrollo para que puedan vivir con mayor autonomía, dignidad e independencia diaria en casa."
          : "We support adults with physical or developmental disabilities so they can live with greater autonomy, dignity, and everyday independence at home.",
      meta: [
        "Medicaid / STAR+PLUS",
        language === "es" ? "Programas de Texas" : "Texas programs",
      ],
      href: "/services/personal-attendant-services",
      linkLabel:
        language === "es"
          ? "Conozca los Servicios de Asistente Personal"
          : "Learn about Personal Attendant Services",
      points:
        language === "es"
          ? [
              "Asistencia de cuidado personal personalizada",
              "Asistencia de movilidad y apoyo de integración comunitaria",
              "Opciones de cuidado de respiro para cuidadores principales",
              "Planes orientados a objetivos basados en preferencias individuales",
            ]
          : [
              "Personalized personal care assistance",
              "Mobility assistance and community integration support",
              "Respite care options for primary caregivers",
              "Goal-oriented plans built around individual preferences",
            ],
    },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={t.heading}
        lead={t.description}
        image="/images/family.jpg"
        cardTitle={t.commitmentTitle}
        cardText={t.commitmentSub}
        cardMore={<Checks items={t.commitPoints} columns={3} />}
      >
        <div className="acts">
          <CallButton href="tel:9723251598" kind="blue">
            {t.callBtn}
          </CallButton>
          <Button href="/contact" kind="line">
            {t.contactBtn}
          </Button>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{t.pathwayHeading}</h2>
          <p className="lead">{t.pathwaySub}</p>
          <ul className="cards">
            {pathways.map((p, i) => (
              <li key={p.photo} id={`pathway-${i}`}>
                <SmartLink href={p.href}>
                  <Photo src={p.photo} />
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <span className="more">
                    {t.learnMore}
                    <span className="sr-only">: {p.title}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t.detailHeading}</h2>
          <div className="mt-8 grid gap-6">
            {detailSections.map((s, i) => (
              <div key={s.title} id={`support-${i}`} className="panel split scroll-mt-40">
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <p>
                    <b>{s.meta.join(" · ")}</b>
                  </p>
                  {s.href && (
                    <p>
                      <SmartLink href={s.href}>{s.linkLabel}</SmartLink>
                    </p>
                  )}
                </div>
                <Checks items={s.points} />
              </div>
            ))}
            <div className="panel split">
              <div>
                <h3>{t.pediatricHeading}</h3>
                <p>{t.pediatricDesc}</p>
                <p>
                  <SmartLink href="/services/pediatric-services">{t.pediatricBtn}</SmartLink>
                </p>
              </div>
              <Checks items={t.pediatricPoints} />
            </div>
          </div>
        </div>
      </section>

      <Band title={t.transitionTitle} text={t.transitionDesc}>
        <Button href="/contact">{t.transitionBtn}</Button>
      </Band>

      <CmsCustomSections pageSlug="who-we-serve" />
    </div>
  );
}
