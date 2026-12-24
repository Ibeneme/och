"use client";

import { Button, CallButton, Checks, Fold } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";

const PROGRAMS_BY_LANG = {
  en: [
    {
      name: "STAR+PLUS",
      who: "Adults 65 and older, and adults with disabilities",
      detail:
        "Covers long-term services and supports at home: personal attendant services, home health, and Community First Choice. Your plan's service coordinator authorizes the hours.",
      plans: [
        "Molina Healthcare of Texas",
        "Superior HealthPlan",
        "UnitedHealthcare Community Plan",
      ],
    },
    {
      name: "STAR",
      who: "Children, families, and pregnant women",
      plans: [
        "Aetna Better Health of Texas",
        "Molina Healthcare of Texas",
        "Wellpoint Texas",
      ],
    },
    {
      name: "STAR Kids",
      who: "Children and young adults 20 and under with disabilities",
      detail:
        "Covers in-home attendant care, private duty nursing, and respite for children with complex medical needs.",
      plans: ["Aetna Better Health of Texas", "Wellpoint Texas"],
    },
    {
      name: "CHIP and CHIP Perinate",
      who: "Children's health coverage",
      plans: [
        "Aetna Better Health of Texas",
        "Molina Healthcare of Texas",
        "Wellpoint Texas",
      ],
    },
  ],
  es: [
    {
      name: "STAR+PLUS",
      who: "Adultos de 65 años o más y adultos con discapacidades",
      detail:
        "Cubre servicios y apoyos a largo plazo en el hogar: servicios de asistente personal, salud en el hogar y Community First Choice. El coordinador de servicios de su plan autoriza las horas.",
      plans: [
        "Molina Healthcare of Texas",
        "Superior HealthPlan",
        "UnitedHealthcare Community Plan",
      ],
    },
    {
      name: "STAR",
      who: "Niños, familias y mujeres embarazadas",
      plans: [
        "Aetna Better Health of Texas",
        "Molina Healthcare of Texas",
        "Wellpoint Texas",
      ],
    },
    {
      name: "STAR Kids",
      who: "Niños y jóvenes de hasta 20 años con discapacidades",
      detail:
        "Cubre atención de asistente en el hogar, enfermería de turno privado y cuidado de relevo para niños con necesidades médicas complejas.",
      plans: ["Aetna Better Health of Texas", "Wellpoint Texas"],
    },
    {
      name: "CHIP y CHIP Perinatal",
      who: "Cobertura de salud para niños",
      plans: [
        "Aetna Better Health of Texas",
        "Molina Healthcare of Texas",
        "Wellpoint Texas",
      ],
    },
  ],
};

const defaultCoverage = {
  en: {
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
};

export default function Scrollers() {
  const { language } = useLanguage();
  const site = useSiteIdentity();
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "coverage-options",
    defaultCoverage
  );

  if (!visible) return null;

  const programs = PROGRAMS_BY_LANG[language];
  const verify: string[] = Array.isArray(t.verify) ? t.verify : [];
  const tel = `tel:${site.intakePhoneTel}`;
  const phone = <a href={tel}>{site.intakePhone}</a>;

  return (
    <section data-cms-section={sectionKey} id="coverage" className="sec">
      <div className="wrap split split-wide">
        <div>
          <h2>{t.heading}</h2>
          <p className="lead">{t.intro}</p>
          <h3 className="mt-8">{t.verifyTitle}</h3>
          <Checks
            items={verify.map((line, i) =>
              i === 2 ? (
                <>
                  {line} {phone}
                </>
              ) : (
                line
              )
            )}
          />
          <div className="acts">
            <CallButton href={tel} kind="blue">
              {t.call} {site.intakePhone}
            </CallButton>
            <Button href={t.contactHref} kind="line">
              {t.contact}
            </Button>
          </div>
        </div>

        <div className="acc">
          <Fold title={t.medicareTitle} lead={t.medicareLead} open>
            <p>{t.medicareBody}</p>
            <p>{t.medicareNote}</p>
          </Fold>
          <Fold title={t.medicaidTitle} lead={t.medicaidLead}>
            <p>{t.medicaidBody}</p>
            <ul className="tiles">
              {programs.map((p) => (
                <li key={p.name}>
                  <h4>{p.name}</h4>
                  <p>{p.who}</p>
                  {"detail" in p && p.detail && <p>{p.detail}</p>}
                  <p>{t.plansLabel}</p>
                  <ul className="mt-0!">
                    {p.plans.map((plan) => (
                      <li key={plan}>{plan}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <h4>{t.traditionalName}</h4>
            <p>{t.traditional}</p>
            <p>
              {t.notSure} {phone} {t.notSureEnd}
            </p>
          </Fold>
          <Fold title={t.vaTitle} lead={t.vaLead}>
            <p>{t.vaBody}</p>
          </Fold>
          <Fold title={t.payTitle} lead={t.payLead}>
            <p>{t.payBody}</p>
          </Fold>
          <p className="small mt-6">{t.footer}</p>
        </div>
      </div>
    </section>
  );
}
