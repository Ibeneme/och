"use client";

import { ChevronDown } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import { Button, CallButton, Checks, PageHero } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { siteConfig } from "@/src/constants/siteConfig";
import { phoneWithExt, telWithExt } from "@/src/constants/phone";

const PHONE = phoneWithExt(1);
const PHONE_HREF = telWithExt(1);

type Program = {
  name: string;
  who: string;
  detail?: string;
  plans?: string[];
  links?: { label: string; href: string }[];
};

const copy = {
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
    glance: [
      {
        id: "medicare",
        name: "Medicare",
        line: "Parts A and B, for skilled home health",
      },
      {
        id: "medicaid",
        name: "Texas Medicaid",
        line: "STAR+PLUS, STAR, STAR Kids, CHIP",
      },
      { id: "veterans", name: "Veterans", line: "VA Community Care" },
      {
        id: "private-pay",
        name: "Private pay",
        line: "Self-funded arrangements",
      },
    ],
    medicare: {
      title: "Medicare-certified home health",
      body: "We are a Medicare-certified home health agency. Medicare covers skilled care at home: nursing, physical therapy, occupational therapy, speech therapy, medical social services, and home health aide visits ordered as part of your plan of care.",
      callout:
        "To receive care from us, you need both Medicare Part A and Part B. We are not able to accept Part A alone or Part B alone.",
      note: "Coverage is subject to eligibility and documented medical necessity, and your physician must order the services.",
      faq: [
        {
          q: "Does Medicare cover home health care?",
          a: "Yes, if you qualify. Medicare covers home health care when a doctor or other provider, such as a nurse practitioner, sees you in person, confirms you need it, and orders it. You must need part-time or intermittent skilled care, and you must be homebound, which generally means leaving home takes a lot of effort and help. The care must come from a Medicare-certified home health agency. One Community Home Health is Medicare-certified.",
        },
        {
          q: "What does it cost?",
          a: "Medicare says you pay nothing for covered home health services. For covered medical equipment, you pay 20% of the Medicare-approved amount after you meet the Part B deductible.",
        },
        {
          q: "What doesn't Medicare cover?",
          a: "Around-the-clock care at home, meal delivery, homemaker services unrelated to your care plan, or personal care when that is the only care you need.",
        },
      ],
      source: {
        label: "Source: Medicare.gov, home health services (checked December 22, 2026)",
        href: "https://www.medicare.gov/coverage/home-health-services",
      },
    },
    medicaid: {
      title: "Texas Medicaid managed care and traditional programs",
      body: "We are licensed for all four Texas Medicaid managed care programs (STAR+PLUS, STAR, STAR Kids, and CHIP) as well as the traditional state programs. Whether we can serve you depends on your program, your plan, and your county, so the fastest way to find out is to call us and read the front of your card.",
      plansHeading: "Texas Medicaid health plans we accept",
      programs: [
        {
          name: "STAR+PLUS",
          who: "Adults 65 and older, and adults with disabilities",
          detail:
            "Covers long-term services and supports at home. Through it we provide personal attendant services, home health, and Community First Choice. Your plan's service coordinator authorizes the hours.",
          plans: [
            "Molina Healthcare of Texas",
            "Superior HealthPlan",
            "UnitedHealthcare Community Plan",
          ],
          links: [
            {
              label: "Learn about Personal Attendant Services →",
              href: "/services/personal-attendant-services",
            },
            {
              label: "Get paid to care for a loved one →",
              href: "/services/get-paid-to-care-for-a-loved-one",
            },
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
            "Covers in-home attendant care, private duty nursing, and respite for children with disabilities and complex medical needs.",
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
      ] as Program[],
      traditionalTitle: "Traditional Texas Medicaid",
      traditional:
        "We also serve members under the HHSC-administered programs, including Primary Home Care and Community Attendant Services: attendant care for people who need help with daily activities and who are not enrolled in managed care.",
      notSure: "Not sure which program or plan you're in? Call",
      notSureEnd:
        "and read us what's on the front of your card. We will tell you in one call whether we can serve you.",
    },
    va: {
      title: "VA Community Care",
      body: "We serve veterans with authorized home care through VA Community Care. A VA referral and authorization must be in place before services begin. Call us and we can help you understand what's needed.",
    },
    pay: {
      title: "Private payment arrangements",
      body: "If you don't have coverage, or you want services beyond what your plan authorizes, we offer private payment arrangements. Rates and availability are discussed during your consultation.",
    },
    footer: [
      "Coverage and authorization vary by plan, product, eligibility, service, and location.",
      "Acceptance of a plan does not guarantee coverage of a specific service. We verify benefits and obtain authorization before care begins.",
    ],
  },
  es: {
    title: "Opciones de seguro y pago",
    intro: `${siteConfig.name} trabaja con Medicare, Medicaid de Texas, el VA y pago privado. Nuestro equipo verifica su cobertura y gestiona las autorizaciones antes de comenzar la atención, para que usted no tenga que resolverlo por su cuenta.`,
    call: "Llamar",
    contact: "Contacte a nuestro equipo",
    handleTitle: "Lo que gestionamos por usted",
    handle: [
      "Verificamos directamente su elegibilidad de seguro.",
      "Gestionamos las autorizaciones previas antes de comenzar la atención.",
      "¿No sabe qué cobertura tiene? Llámenos y la revisamos por usted.",
    ],
    glanceTitle: "Cuatro formas de pagar la atención",
    glance: [
      {
        id: "medicare",
        name: "Medicare",
        line: "Partes A y B, para salud en el hogar especializada",
      },
      {
        id: "medicaid",
        name: "Medicaid de Texas",
        line: "STAR+PLUS, STAR, STAR Kids, CHIP",
      },
      { id: "veterans", name: "Veteranos", line: "VA Community Care" },
      {
        id: "private-pay",
        name: "Pago privado",
        line: "Arreglos de pago propio",
      },
    ],
    medicare: {
      title: "Salud en el hogar certificada por Medicare",
      body: "Somos una agencia de salud en el hogar certificada por Medicare. Medicare cubre la atención especializada en el hogar: enfermería, terapia física, terapia ocupacional, terapia del habla, servicios sociales médicos y visitas de auxiliares de salud en el hogar indicadas en su plan de atención.",
      callout:
        "Para recibir atención con nosotros, necesita tanto la Parte A como la Parte B de Medicare. No podemos aceptar solo la Parte A ni solo la Parte B.",
      note: "La cobertura depende de la elegibilidad y de la necesidad médica documentada, y su médico debe ordenar los servicios.",
      faq: [
        {
          q: "¿Medicare cubre la atención médica en el hogar?",
          a: "Sí, si cumple los requisitos. Medicare cubre la atención médica en el hogar cuando un médico u otro proveedor, como un enfermero practicante, lo ve en persona, confirma que la necesita y la ordena. Debe necesitar atención especializada a tiempo parcial o intermitente y estar confinado en el hogar, lo que por lo general significa que salir de casa le exige mucho esfuerzo y ayuda. La atención debe provenir de una agencia de salud en el hogar certificada por Medicare. One Community Home Health está certificada por Medicare.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "Medicare indica que usted no paga nada por los servicios de salud en el hogar cubiertos. Por el equipo médico cubierto, paga el 20 % de la cantidad aprobada por Medicare después de alcanzar el deducible de la Parte B.",
        },
        {
          q: "¿Qué no cubre Medicare?",
          a: "La atención en el hogar las 24 horas, la entrega de comidas, los servicios domésticos no relacionados con su plan de cuidado, ni el cuidado personal cuando es la única atención que necesita.",
        },
      ],
      source: {
        label: "Fuente: Medicare.gov, servicios de salud en el hogar (consultado el 22 de diciembre de 2026)",
        href: "https://es.medicare.gov/coverage/home-health-services",
      },
    },
    medicaid: {
      title:
        "Atención administrada y programas tradicionales de Medicaid de Texas",
      body: "Tenemos licencia para los cuatro programas de atención administrada de Medicaid de Texas (STAR+PLUS, STAR, STAR Kids y CHIP) y para los programas estatales tradicionales. Que podamos atenderle depende de su programa, su plan y su condado, así que lo más rápido es llamarnos y leernos el frente de su tarjeta.",
      plansHeading: "Planes de salud de Medicaid de Texas que aceptamos",
      programs: [
        {
          name: "STAR+PLUS",
          who: "Adultos de 65 años o más y adultos con discapacidades",
          detail:
            "Cubre servicios y apoyos a largo plazo en el hogar. A través de él ofrecemos servicios de asistente personal, salud en el hogar y Community First Choice. El coordinador de servicios de su plan autoriza las horas.",
          plans: [
            "Molina Healthcare of Texas",
            "Superior HealthPlan",
            "UnitedHealthcare Community Plan",
          ],
          links: [
            {
              label: "Conozca los Servicios de Asistencia Personal →",
              href: "/services/personal-attendant-services",
            },
            {
              label: "Reciba un pago por cuidar a un ser querido →",
              href: "/services/get-paid-to-care-for-a-loved-one",
            },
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
            "Cubre atención de asistente en el hogar, enfermería de turno privado y cuidado de relevo para niños con discapacidades y necesidades médicas complejas.",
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
      ] as Program[],
      traditionalTitle: "Medicaid tradicional de Texas",
      traditional:
        "También atendemos a miembros de los programas administrados por HHSC, incluidos Primary Home Care y Community Attendant Services: atención de asistente para personas que necesitan ayuda con las actividades diarias y que no están inscritas en atención administrada.",
      notSure: "¿No sabe en qué programa o plan está? Llame al",
      notSureEnd:
        "y léanos lo que dice el frente de su tarjeta. En una sola llamada le diremos si podemos atenderle.",
    },
    va: {
      title: "VA Community Care",
      body: "Atendemos a veteranos con atención domiciliaria autorizada a través de VA Community Care. Debe existir una remisión y autorización del VA antes de comenzar los servicios. Llámenos y le ayudamos a entender qué se necesita.",
    },
    pay: {
      title: "Arreglos de pago privado",
      body: "Si no tiene cobertura, o desea servicios adicionales a los que autoriza su plan, ofrecemos arreglos de pago privado. Las tarifas y la disponibilidad se hablan durante su consulta.",
    },
    footer: [
      "La cobertura y la autorización varían según el plan, el producto, la elegibilidad, el servicio y la ubicación.",
      "Aceptar un plan no garantiza la cobertura de un servicio específico. Verificamos los beneficios y obtenemos la autorización antes de comenzar la atención.",
    ],
  },
};

export default function InsurancePaymentOptionsPage() {
  const { data: t, sectionKey } = useCmsSection(
    "insurance-payment-options",
    "main",
    copy
  );
  const phoneLink = <a href={PHONE_HREF}>{PHONE}</a>;

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={t.title}
        lead={t.intro}
        image="/images/services/ot_c.jpg"
        cardTitle={t.handleTitle}
        cardMore={
          <Checks
            columns={3}
            items={t.handle.map((line, i) =>
              i === 2 ? (
                <>
                  {line} {phoneLink}
                </>
              ) : (
                line
              )
            )}
          />
        }
      >
        <div className="acts">
          <CallButton href={PHONE_HREF} kind="blue">
            {t.call} {PHONE}
          </CallButton>
          <Button href="/contact" kind="line">
            {t.contact}
          </Button>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{t.glanceTitle}</h2>
          <ul className="need need-even mt-8!">
            {t.glance.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>
                  <span>
                    {g.name}
                    <small>{g.line}</small>
                  </span>
                  <ChevronDown size={24} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="medicare" className="sec">
        <div className="wrap split split-wide">
          <div>
            <h2>{t.medicare.title}</h2>
            <p className="lead">{t.medicare.body}</p>
            <div className="note mt-6">
              <p>
                <b>{t.medicare.callout}</b>
              </p>
              <p>{t.medicare.note}</p>
            </div>
          </div>
          <div>
            {t.medicare.faq.map((item) => (
              <div key={item.q} className="mb-7">
                <h3>{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
            <p className="small">
              <a href={t.medicare.source.href} target="_blank" rel="noopener noreferrer">
                {t.medicare.source.label}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="medicaid" className="sec sec-sky">
        <div className="wrap">
          <h2>{t.medicaid.title}</h2>
          <p className="lead max-w-[50rem]!">{t.medicaid.body}</p>
          <h3 className="mt-10">{t.medicaid.plansHeading}</h3>
          <div className="cols-2 mt-5! gap-6!">
            {t.medicaid.programs.map((p) => (
              <div key={p.name} className="panel">
                <h4 className="text-2xl">{p.name}</h4>
                <p className="mt-1!">
                  <b>{p.who}</b>
                </p>
                {p.detail && <p>{p.detail}</p>}
                {p.plans && <Checks items={p.plans} />}
                {p.links?.map((l) => (
                  <p key={l.href}>
                    <Link href={l.href}>{l.label.replace(/\s*→$/, "")}</Link>
                  </p>
                ))}
              </div>
            ))}
          </div>
          <h3 className="mt-10">{t.medicaid.traditionalTitle}</h3>
          <p className="mt-2 max-w-[50rem]">{t.medicaid.traditional}</p>
          <p className="mt-6 max-w-[50rem]">
            <b>
              {t.medicaid.notSure} {phoneLink} {t.medicaid.notSureEnd}
            </b>
          </p>
          <div className="acts">
            <CallButton href={PHONE_HREF} kind="blue">
              {t.call} {PHONE}
            </CallButton>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div id="veterans" className="scroll-mt-40">
            <h2>{t.va.title}</h2>
            <p className="lead">{t.va.body}</p>
          </div>
          <div id="private-pay" className="scroll-mt-40">
            <h2>{t.pay.title}</h2>
            <p className="lead">{t.pay.body}</p>
          </div>
        </div>
        <div className="wrap small mt-12">
          {t.footer.map((line) => (
            <p key={line} className="mt-2">
              {line}
            </p>
          ))}
        </div>
      </section>

      <CmsCustomSections pageSlug="insurance-payment-options" />
    </div>
  );
}
