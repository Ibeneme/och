"use client";

import { ClipboardCheck, Compass, Home } from "lucide-react";
import {
  Button,
  CallButton,
  Checks,
  PageHero,
  Photo,
  Points,
  SmartLink,
  Steps,
} from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";

export interface TestimonialItem {
  quote: string;
  quoteEs: string;
  author: string;
  details: string;
  detailsEs: string;
  seed: boolean;
  category: string;
  categoryEs: string;
}

export const seedTestimonials: TestimonialItem[] = [
  {
    quote:
      "The VA paperwork said I qualified for help. Getting someone to actually show up was a different story. One Community sat on the phone with my coordinator until the hours got approved, and then they sat on it again when the authorization lapsed. I did twenty-two years in the Army. I know the difference between somebody who says they'll handle it and somebody who handles it.",
    quoteEs:
      "El papeleo del VA decía que califiqué para recibir ayuda. Conseguir que alguien realmente se presentara fue otra historia. One Community se quedó al teléfono con mi coordinador hasta que se aprobaron las horas, y luego volvieron a hacerlo cuando caducó la autorización. Serví veintidós años en el Ejército. Conozco la diferencia entre alguien que dice que se encargará y alguien que realmente lo hace.",
    author: "James W.",
    details: "Fort Worth - Veteran, client since 2023",
    detailsEs: "Fort Worth - Veterano, cliente desde 2023",
    seed: false,
    category: "Veteran Care",
    categoryEs: "Cuidado de Veteranos",
  },
  {
    quote:
      "I quit my job to take care of my mother. I didn't know there was any other option. My mom's service coordinator mentioned One Community, and within a few weeks I was hired, trained, and getting a paycheck for the work I was already doing every single day. I'm still her daughter first. But now the light bill gets paid too.",
    quoteEs:
      "Renuncié a mi trabajo para cuidar a mi madre. No sabía que había otra opción. El coordinador de servicios de mi mamá mencionó a One Community, y a las pocas semanas me contrataron, me capacitaron y recibí un cheque por el trabajo que ya hacía todos los días. Sigo siendo su hija primero. Pero ahora la factura de la luz también se paga.",
    author: "Maribel C.",
    details: "Grand Prairie - Daughter and paid attendant",
    detailsEs: "Grand Prairie - Hija y asistente remunerada",
    seed: false,
    category: "Family Attendant",
    categoryEs: "Asistente Familiar",
  },
  {
    quote:
      "Nurse Angela came out herself the first week. She sat at my kitchen table and asked what my day actually looks like, not what was on a form. Nobody had asked me that before.",
    quoteEs:
      "La enfermera Angela vino en persona la primera semana. Se sentó a la mesa de mi cocina y me preguntó cómo es realmente mi día, no lo que decía un formulario. Nadie me había preguntado eso antes.",
    author: "Ruby T.",
    details: "DeSoto - Client",
    detailsEs: "DeSoto - Cliente",
    seed: false,
    category: "Skilled Nursing",
    categoryEs: "Enfermería Especializada",
  },
  {
    quote:
      "I live in Houston and my father lives in Arlington. I used to call him twice a day and still not know how he was doing. Now I get a call from his attendant if something seems off, and Angela has called me herself twice when Dad's blood pressure looked wrong. He's ninety-one and he's still in the house he bought in 1974. That's because of them.",
    quoteEs:
      "Vivo en Houston y mi padre vive en Arlington. Solía llamarlo dos veces al día y aun así no sabía cómo estaba. Ahora recibo una llamada de su asistente si algo parece extraño, y Angela me ha llamado ella misma dos veces cuando la presión arterial de papá no estaba bien. Tiene noventa y un años y sigue en la casa que compró en 1974. Eso es gracias a ellos.",
    author: "Marcus B.",
    details: "Arlington - Son of a client",
    detailsEs: "Arlington - Hijo de un cliente",
    seed: false,
    category: "Family Member",
    categoryEs: "Familiar del Cliente",
  },
  {
    quote:
      "After my husband passed I found out I qualified for a VA benefit I'd never heard of. One Community didn't file anything for me - they were clear that they couldn't - but they pointed me to the county veterans office, and they told me exactly what home care would cost so I had a real number to work with. The lady who comes now, Yolanda, has been with me two years. She knows how I take my coffee and she knows when to tell me to sit down. I'm eighty-four and I am still in my own home.",
    quoteEs:
      "Después de que falleció mi esposo, descubrí que calificaba para un beneficio del VA del que nunca había oído hablar. One Community no presentó nada por mí —fueron claros en que no podían— pero me indicaron la oficina de veteranos del condado y me dijeron exactamente cuánto costaría la atención domiciliaria para tener un número real con el que trabajar. La señora que viene ahora, Yolanda, lleva dos años conmigo. Sabe cómo tomo mi café y sabe cuándo decirme que me siente. Tengo ochenta y cuatro años y sigo en mi propia casa.",
    author: "Eleanor M.",
    details: "Cedar Hill - Surviving spouse of a Korean War veteran",
    detailsEs:
      "Cedar Hill - Cónyuge sobreviviente de un veterano de la Guerra de Corea",
    seed: false,
    category: "Veteran Spouse",
    categoryEs: "Cónyuge de Veterano",
  },
];

const PHONE = "(972) 325-1598";
const PHONE_HREF = "tel:9723251598";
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

const copy = {
  en: {
    heroTitleA: "Home health care that",
    heroTitleB: "shows up",
    heroBody:
      "One Community Home Health brings skilled nursing, therapy, and daily personal care to people in their own homes across North Texas, led by a nurse and built around how each person actually lives.",
    call: "Call",
    request: "Request care",
    glanceTitle: "At a glance",
    facts: [
      { n: "8", l: "North Texas counties served" },
      { n: "2010", l: "Serving families since" },
      { n: "Medicare", l: "Certified home health agency" },
      { n: "STAR+PLUS", l: "Contracted Medicaid plans" },
    ],
    whoTitle: "A nurse-led agency with a simple job: keep people home",
    whoBody1:
      "JACOP Healthcare Services, Inc., doing business as One Community Home Health, is based in Grand Prairie, Texas. Our care is led by a registered nurse, and it starts with a conversation about what a normal day looks like, not a form.",
    whoBody2:
      "From there we handle the parts that wear families out: confirming coverage, coordinating authorizations and paperwork, and keeping everyone who cares for the client on the same plan.",
    founderRole: "Founder, Administrator, and Director of Nursing",
    founderLink: "Meet our leadership",
    pillarsTitle: "Three things we do every time",
    pillars: [
      {
        title: "Care built around your day",
        body: "A nurse or coordinator visits to understand your routine, your home, and what a hard day looks like before a plan is written.",
      },
      {
        title: "We handle the paperwork",
        body: "We verify benefits and eligibility, coordinate prior authorizations, and support billing, so families are not left on hold.",
      },
      {
        title: "Rooted in North Texas",
        body: "Our team lives and works in the communities we serve, from our Grand Prairie office to homes across eight counties.",
      },
    ],
    storiesTitle: "Trusted voices from the families we serve",
    stepsTitle: "How care begins",
    steps: [
      {
        title: "We check your coverage",
        desc: "Tell us your program and plan and we will confirm what you are eligible for.",
      },
      {
        title: "We visit and plan",
        desc: "A nurse or coordinator visits to build a plan around your actual day.",
      },
      {
        title: "Match and schedule",
        desc: "You meet the person before they start. If the fit isn't right, we change it.",
      },
    ],
    areaTitle: "Across the Dallas–Fort Worth area",
    areaBody:
      "We care for people in their own homes, in a family member's home, and in assisted living communities across eight North Texas counties.",
    officeLabel: "Our office",
    officeAddress: "3560 Quannah Drive, Grand Prairie, TX 75052",
    contactUs: "Contact us",
    ctaTitle: "Talk to someone today",
    ctaBody:
      "Call and a person who knows the DFW area will answer. Tell us what a hard day looks like and we will tell you what we can do about it.",
  },
  es: {
    heroTitleA: "Atención médica en el hogar que",
    heroTitleB: "sí se presenta",
    heroBody:
      "One Community Home Health lleva enfermería especializada, terapia y cuidado personal diario a las personas en sus propios hogares en el norte de Texas, bajo la dirección de una enfermera y adaptado a cómo vive realmente cada persona.",
    call: "Llamar",
    request: "Solicitar atención",
    glanceTitle: "De un vistazo",
    facts: [
      { n: "8", l: "condados del norte de Texas" },
      { n: "2010", l: "Sirviendo a familias desde" },
      { n: "Medicare", l: "Agencia certificada de salud en el hogar" },
      { n: "STAR+PLUS", l: "Planes de Medicaid contratados" },
    ],
    whoTitle:
      "Una agencia dirigida por una enfermera con una misión simple: mantener a las personas en casa",
    whoBody1:
      "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health, tiene su sede en Grand Prairie, Texas. Nuestra atención está dirigida por una enfermera registrada y comienza con una conversación sobre cómo es un día normal, no con un formulario.",
    whoBody2:
      "A partir de ahí nos encargamos de lo que más cansa a las familias: confirmar la cobertura, coordinar autorizaciones y trámites, y mantener a todos los que cuidan al cliente con el mismo plan.",
    founderRole: "Fundadora, Administradora y Directora de Enfermería",
    founderLink: "Conozca a nuestro liderazgo",
    pillarsTitle: "Tres cosas que hacemos siempre",
    pillars: [
      {
        title: "Atención adaptada a su día",
        body: "Una enfermera o coordinador visita su hogar para entender su rutina y cómo es un día difícil antes de escribir un plan.",
      },
      {
        title: "Nos encargamos del papeleo",
        body: "Verificamos beneficios y elegibilidad, coordinamos autorizaciones previas y apoyamos la facturación, para que las familias no queden esperando en el teléfono.",
      },
      {
        title: "Arraigados en el norte de Texas",
        body: "Nuestro equipo vive y trabaja en las comunidades que atendemos, desde nuestra oficina en Grand Prairie hasta hogares en ocho condados.",
      },
    ],
    storiesTitle: "Lo que dicen las familias a las que servimos",
    stepsTitle: "Cómo comienza la atención",
    steps: [
      {
        title: "Verificamos su cobertura",
        desc: "Díganos su plan para confirmar elegibilidad y autorizaciones.",
      },
      {
        title: "Evaluamos en persona",
        desc: "Un coordinador visita su hogar para crear un plan adaptado a su rutina real.",
      },
      {
        title: "Asignamos su asistente",
        desc: "Conoce al asistente antes de iniciar. Si no es compatible, lo ajustamos.",
      },
    ],
    areaTitle: "En toda el área de Dallas–Fort Worth",
    areaBody:
      "Atendemos a personas en sus propios hogares, en casa de un familiar y en comunidades de vida asistida en ocho condados del norte de Texas.",
    officeLabel: "Nuestra oficina",
    officeAddress: "3560 Quannah Drive, Grand Prairie, TX 75052",
    contactUs: "Contáctenos",
    ctaTitle: "Hable con alguien hoy",
    ctaBody:
      "Llame y le responderá alguien que conoce el área de DFW. Cuéntenos cómo es un día difícil y le diremos qué podemos hacer.",
  },
};

const PILLAR_ICONS = [Compass, ClipboardCheck, Home];

export default function TestimonialsComponent() {
  const { language } = useLanguage();
  const es = language === "es";
  const { data: t, sectionKey } = useCmsSection("about-us", "header", copy);

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={`${t.heroTitleA} ${t.heroTitleB}`}
        lead={t.heroBody}
        image="/images/home_a.jpg"
        cardTitle={t.glanceTitle}
        cardMore={
          <dl className="facts">
            {t.facts.map((f) => (
              <div key={f.l}>
                <dt>{f.l}</dt>
                <dd>{f.n}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <div className="acts">
          <Button href="/request-care" kind="sun">
            {t.request}
          </Button>
          <CallButton href={PHONE_HREF}>
            {t.call} {PHONE}
          </CallButton>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap split split-form">
          <div>
            <h2>{t.whoTitle}</h2>
            <p className="lead">{t.whoBody1}</p>
            <p className="lead">{t.whoBody2}</p>
          </div>
          <div className="panel panel-gold">
            <h3>Angela Ananti, BSN, RN</h3>
            <p>{t.founderRole}</p>
            <p>
              <SmartLink href="/about-us/leadership">
                <b className="text-inherit">{t.founderLink}</b>
              </SmartLink>
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split-wide">
          <Photo src="/images/services/ot_c.jpg" />
          <div>
            <h2>{t.pillarsTitle}</h2>
            <Points
              columns={1}
              items={t.pillars.map((p, i) => ({
                icon: PILLAR_ICONS[i % PILLAR_ICONS.length],
                title: p.title,
                desc: p.body,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t.storiesTitle}</h2>
          <ul className="quotes">
            {seedTestimonials.map((item) => (
              <li key={item.author}>
                <figure>
                  <blockquote>
                    <p>&ldquo;{es ? item.quoteEs : item.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption>
                    <b>{item.author}</b>
                    <span className="block">{es ? item.detailsEs : item.details}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.stepsTitle}</h2>
          <Steps columns={3} items={t.steps} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split-form">
          <div>
            <h2>{t.areaTitle}</h2>
            <p className="lead">{t.areaBody}</p>
            <Checks columns={2} items={COUNTIES} />
          </div>
          <div className="panel">
            <h3>{t.officeLabel}</h3>
            <p>{t.officeAddress}</p>
            <div className="acts">
              <CallButton href={PHONE_HREF} kind="blue">
                {PHONE}
              </CallButton>
              <Button href="/contact" kind="line">
                {t.contactUs}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CmsCustomSections pageSlug="about-us" />
    </div>
  );
}
