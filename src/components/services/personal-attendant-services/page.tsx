"use client";

import { Clock, Heart, House, Users } from "lucide-react";
import {
  Band,
  Button,
  CallButton,
  Checks,
  Disc,
  PageHero,
  Steps,
} from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import ServiceCoordinatorsBlock from "@/src/components/ServiceCoordinatorsBlock";

const PHONE = "(972) 325-1598, ext. 1";
const COUNTIES = [
  "Collin",
  "Dallas",
  "Denton",
  "Ellis",
  "Johnson",
  "Kaufman",
  "Rockwall",
  "Tarrant",
];

export default function PersonalAttendantServicesPage() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const t = (en: string, es: string) => (isSpanish ? es : en);
  const { data: cms, sectionKey } = useCmsSection(
    "services/personal-attendant-services",
    "main",
    {
      en: {
        heading: "Personal attendant services at home",
        subtitle:
          "Hands-on help with bathing, dressing, grooming, meals, light housekeeping, and getting around safely at home.",
        ctaCall: `Call intake: ${PHONE}`,
        ctaRequest: "Request care",
      },
      es: {
        heading: "Servicios de asistencia personal en el hogar",
        subtitle:
          "Ayuda práctica y cotidiana para vivir con independencia, de alguien en quien puede confiar todos los días.",
        ctaCall: `Llamar a Admisiones: ${PHONE}`,
        ctaRequest: "Solicitar atención",
      },
    }
  );

  const covered = [
    "STAR+PLUS",
    "Primary Home Care",
    "Community Attendant Services",
    t("VA Community Care", "VA Community Care"),
    t("Private pay", "Pago privado"),
  ];

  const help = [
    {
      icon: Heart,
      title: t("Personal care", "Cuidado personal"),
      items: [
        t("Bathing, showering, and grooming", "Baño, ducha y arreglo personal"),
        t("Dressing and undressing", "Vestirse y desvestirse"),
        t(
          "Using the bathroom, and help with incontinence care",
          "Uso del baño y ayuda con el cuidado de incontinencia"
        ),
        t(
          "Getting in and out of bed or a chair, and moving safely around the house",
          "Entrar y salir de la cama o silla, y moverse con seguridad"
        ),
        t(
          "Eating, and help preparing meals that match any diet restrictions",
          "Alimentación y preparación de comidas según dietas"
        ),
        t(
          "Reminders to take medication on time",
          "Recordatorios para tomar medicamentos a tiempo"
        ),
      ],
    },
    {
      icon: House,
      title: t("Keeping the household running", "Mantenimiento del hogar"),
      items: [
        t(
          "Light housekeeping, laundry, and changing linens",
          "Limpieza ligera, lavandería y cambio de ropa de cama"
        ),
        t("Washing up after meals", "Lavar los platos después de las comidas"),
        t("Grocery and errand assistance", "Asistencia con compras y mandados"),
        t(
          "Getting ready for appointments so nothing is a scramble",
          "Prepararse para citas para que nada sea apresurado"
        ),
      ],
    },
    {
      icon: Users,
      title: t("Companionship and supervision", "Compañía y supervisión"),
      items: [
        t(
          "Someone present so a person who should not be alone is not alone",
          "Alguien presente para que quien no deba estar solo, no lo esté"
        ),
        t(
          "Conversation, activities, and a reason to look forward to the day",
          "Conversación, actividades y un motivo para esperar el día"
        ),
        t(
          "Safety checks for a person at risk of falling or wandering",
          "Revisiones de seguridad para personas con riesgo de caídas"
        ),
      ],
    },
    {
      icon: Clock,
      title: t("Respite for family caregivers", "Respiro para cuidadores"),
      items: [
        t(
          "Scheduled relief so the family member doing the caring can sleep, work, go to their own doctor, or take a break without worrying",
          "Alivio programado para que el familiar cuidador pueda dormir, trabajar, ir a su propio médico o tomar un descanso sin preocupaciones"
        ),
      ],
    },
  ];

  const whoFor = [
    t(
      "Older adults who are managing at home but cannot do everything alone anymore",
      "Adultos mayores que se manejan en casa pero ya no pueden hacerlo todo solos"
    ),
    t(
      "Adults with disabilities who need daily hands-on support to live independently",
      "Adultos con discapacidades que necesitan apoyo diario para vivir de forma independiente"
    ),
    t(
      "People recovering from a hospital stay, a surgery, or a fall",
      "Personas recuperándose de una estancia hospitalaria, cirugía o caída"
    ),
    t(
      "People living with a long-term condition that makes daily tasks harder than they used to be",
      "Personas con una condición a largo plazo que dificulta las tareas diarias"
    ),
    t(
      "Families who are doing the caring themselves and need real relief, not just advice",
      "Familias que cuidan por sí mismas y necesitan un alivio real"
    ),
  ];

  const payment = [
    {
      title: t("Texas Medicaid: STAR+PLUS", "Medicaid de Texas: STAR+PLUS"),
      body: t(
        "If you are on STAR+PLUS, personal attendant services are a covered benefit. Your health plan's service coordinator authorizes how many hours a week you get, and we provide the attendant.",
        "Si está en STAR+PLUS, los servicios de asistencia personal son un beneficio cubierto. El coordinador de su plan de salud autoriza las horas semanales y nosotros proporcionamos el asistente."
      ),
      note: t(
        "We accept Molina Healthcare, Superior HealthPlan, and UnitedHealthcare Community Plan. We also provide Community First Choice services through STAR+PLUS.",
        "Aceptamos Molina Healthcare, Superior HealthPlan y UnitedHealthcare Community Plan. También ofrecemos servicios de Community First Choice."
      ),
    },
    {
      title: t("Texas Medicaid: traditional programs", "Medicaid tradicional"),
      body: t(
        "If you have Medicaid but are not in a health plan, you may qualify through Primary Home Care or Community Attendant Services, both administered by Texas HHSC. We serve members under both.",
        "Si tiene Medicaid pero no está en un plan de salud, puede calificar mediante Primary Home Care o Community Attendant Services, administrados por HHSC de Texas."
      ),
    },
    {
      title: t("Veterans", "Veteranos"),
      body: t(
        "We provide non-skilled attendant care to veterans through VA Community Care. A VA referral and authorization have to be in place first, and we can walk you through what that takes.",
        "Brindamos atención de asistencia no especializada a veteranos a través de VA Community Care. Se requiere una remisión y autorización previa del VA."
      ),
    },
    {
      title: t("Private pay", "Pago privado"),
      body: t(
        "No insurance required, no authorization to wait on. Call for an hourly rate and we will build a schedule around what you actually need.",
        "Sin seguro requerido ni autorizaciones pendientes. Llame para consultar tarifas por hora y diseñaremos un horario según sus necesidades."
      ),
    },
  ];

  const steps = [
    {
      title: t("We check your coverage", "Verificamos su cobertura"),
      desc: t(
        "Tell us your program and plan and we will confirm what you are eligible for.",
        "Díganos su plan para confirmar elegibilidad y autorizaciones."
      ),
    },
    {
      title: t("We visit and plan", "Evaluamos en persona"),
      desc: t(
        "A nurse or coordinator visits to build a plan around your actual day.",
        "Un coordinador visita su hogar para crear un plan adaptado a su rutina real."
      ),
    },
    {
      title: t("Match and schedule", "Asignamos su asistente"),
      desc: t(
        "You meet the person before they start. If the fit isn't right, we change it.",
        "Conoce al asistente antes de iniciar. Si no es compatible, lo ajustamos."
      ),
    },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero title={cms.heading} lead={cms.subtitle} image="/images/services/ot_k.jpg">
        <div className="acts">
          <Button href="/request-care" kind="sun">
            {cms.ctaRequest}
          </Button>
          <CallButton>{cms.ctaCall}</CallButton>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="lead mt-0!">
              <b>
                {t(
                  "Most people who need care at home do not need a hospital. They need a hand getting out of the shower. Someone to make sure breakfast happens. A person who notices when something is off.",
                  "La mayoría de las personas que necesitan atención en casa no necesitan un hospital. Necesitan una mano al salir de la ducha. Alguien que se asegure de que haya desayuno. Una persona que note cuando algo no está bien."
                )}
              </b>
            </p>
            <p className="lead">
              {t(
                "That is what our attendants do. It is the largest part of what this agency does every day, and it is the reason most of our clients stay in their own homes instead of moving into a facility.",
                "Eso es lo que hacen nuestros asistentes. Es la parte más grande de lo que esta agencia hace cada día, y es la razón por la que la mayoría de nuestros clientes se quedan en sus hogares en lugar de mudarse a un centro."
              )}
            </p>
          </div>
          <div className="panel panel-gold">
            <h2 className="text-[1.875rem]">
              {t(
                "Covered options and programs",
                "Cubierto por STAR+PLUS y Medicaid"
              )}
            </h2>
            <p>
              {t(
                "Across eight North Texas counties, through:",
                "En ocho condados del norte de Texas, a través de:"
              )}
            </p>
            <Checks items={covered} />
            <p className="mt-5!">
              {t(
                "Molina, Superior, and UnitedHealthcare plans. Licensed by Texas HHSC.",
                "Planes de Molina, Superior y UnitedHealthcare. Con licencia de la HHSC de Texas."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t("What an attendant helps with", "En qué ayuda un asistente")}</h2>
          <p className="lead">
            {t(
              "Daily support, built around the person and the home they live in.",
              "Apoyo diario, adaptado a la persona y al hogar en el que vive."
            )}
          </p>
          <div className="cols-2">
            {help.map(({ icon, title, items }) => (
              <div key={title} className="panel">
                <h3 className="flex items-center gap-4">
                  <Disc icon={icon} />
                  {title}
                </h3>
                <Checks items={items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>{t("Who this is for", "Para quién es esto")}</h2>
            <Checks items={whoFor} />
          </div>
          <div>
            <h2>{t("Where we provide care", "Dónde brindamos atención")}</h2>
            <p className="lead">
              {t(
                "We serve people in their own homes, in a family member's home, and in assisted living communities across eight North Texas counties.",
                "Atendemos a personas en sus propios hogares, en casa de un familiar y en comunidades de vida asistida en ocho condados del norte de Texas."
              )}
            </p>
            <ul className="chips">
              {COUNTIES.map((c) => (
                <li key={c}>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec-pale">
        <div className="wrap">
          <h2>
            {t(
              "How attendant care is paid for",
              "Cómo se paga la atención de asistentes"
            )}
          </h2>
          <p className="lead">
            {t(
              "Most of our attendant care is covered. You do not usually pay out of pocket.",
              "La mayor parte de nuestro cuidado está cubierto. Por lo general, no paga de su bolsillo."
            )}
          </p>
          <div className="cols-2">
            {payment.map((p) => (
              <div key={p.title} className="panel">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                {p.note && <p>{p.note}</p>}
              </div>
            ))}
          </div>
          <h3 className="mt-12">
            {t(
              "Not sure what you have, or whether you qualify?",
              "¿No está seguro de su elegibilidad?"
            )}
          </h3>
          <p className="mt-2 max-w-[42rem]">
            {t(
              "Call us, read us what is on the front of your card, and we will tell you where you stand, usually in one call.",
              "Llámenos y léanos lo que dice al frente de su tarjeta; le diremos dónde se encuentra, por lo general en una sola llamada."
            )}
          </p>
          <div className="acts">
            <CallButton kind="blue">{PHONE}</CallButton>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2 className="max-w-[50rem]">
            {t(
              "A family member or friend may be able to be the paid attendant",
              "Un familiar o amigo puede ser el asistente pagado"
            )}
          </h2>
          <p className="lead max-w-[50rem]!">
            {t(
              "In several Texas Medicaid programs, the person already helping (an adult child, a grandchild, a sibling, a neighbor) can be hired, trained, and paid as the official attendant. They become our employee. We handle the hiring paperwork, the training, the payroll, and the state's visit-tracking requirements.",
              "En varios programas de Medicaid de Texas, la persona que ya ayuda (un hijo, nieto, hermano o vecino) puede ser contratada, capacitada y pagada como asistente oficial. Se convierten en empleados nuestros y nosotros manejamos la documentación, capacitación y nómina."
            )}
          </p>
          <div className="acts">
            <Button href="/services/get-paid-to-care-for-a-loved-one" kind="line">
              {t("Learn how it works", "Cómo funciona")}
            </Button>
          </div>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t("What to expect when you call", "Qué esperar cuando llama")}</h2>
          <Steps items={steps} columns={3} />
        </div>
      </section>

      <Band
        title={t("Talk to someone today", "Hable con alguien hoy")}
        text={t(
          "Call and our intake team will help. Tell us what a hard day looks like and we will tell you what we can do about it.",
          "Llame y nuestro equipo de admisión le ayudará. Cuéntenos sus necesidades."
        )}
      >
        <CallButton kind="blue">{PHONE}</CallButton>
        <Button href="/request-care" kind="line">
          {t("Request care", "Solicitar atención")}
        </Button>
      </Band>

      <ServiceCoordinatorsBlock />
      <CmsCustomSections pageSlug="services/personal-attendant-services" />
    </div>
  );
}
