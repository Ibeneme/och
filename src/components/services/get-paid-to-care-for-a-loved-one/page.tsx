"use client";

import { Band, Button, CallButton, Checks, PageHero } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";

const PHONE = "(972) 325-1598, ext. 1";
const PHONE_HREF = "tel:+19723251598,1";

export default function GetPaidToCarePage() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const t = (en: string, es: string) => (isSpanish ? es : en);
  const { data: cms, sectionKey } = useCmsSection(
    "services/get-paid-to-care-for-a-loved-one",
    "main",
    {
      en: {
        heading: "Get paid to care for someone you love",
        subtitle:
          "If you are already caring for a family member or friend, Texas Medicaid may be able to pay you for it.",
        ctaCall: `Call ${PHONE}`,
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
        heading: "Gane dinero por cuidar a alguien que ama",
        subtitle:
          "Si ya cuida a un familiar o amigo, Medicaid de Texas puede pagarle por ello.",
        ctaCall: `Llamar al ${PHONE}`,
        ctaAssessment: "Solicitar evaluación",
        asideTitle: "Nosotros manejamos el papeleo",
        weHandle: [
          "Papeleo de contratación",
          "Capacitación",
          "Nómina",
          "Requisitos de seguimiento de visitas del estado",
        ],
      },
    }
  );

  const weHandle = Array.isArray(cms.weHandle) ? cms.weHandle : [];

  const whoCanBePaid = [
    t("Adult children", "Hijos adultos"),
    t("Siblings", "Hermanos"),
    t("Grandchildren", "Nietos"),
    t("Nieces and nephews", "Sobrinas y sobrinos"),
    t("In-laws", "Familiares políticos"),
    t("Friends", "Amigos"),
    t("Neighbors", "Vecinos"),
    t("Members of your community", "Miembros de su comunidad"),
  ];

  const requirements = [
    t("18 years or older", "Mayor de 18 años"),
    t(
      "Passes a criminal history and registry background check",
      "Pasa una verificación de antecedentes penales y de registros"
    ),
    t(
      "Completes training for the person's specific needs",
      "Completa la capacitación para las necesidades específicas del cliente"
    ),
    t(
      "Records each visit through the state's Electronic Visit Verification (EVV) system",
      "Registra cada visita a través del sistema de Verificación Electrónica de Visitas (EVV) del estado"
    ),
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero title={cms.heading} lead={cms.subtitle} image="/images/home_a.jpg">
        <div className="acts">
          <Button href="/request-care" kind="sun">
            {cms.ctaAssessment}
          </Button>
          <CallButton>{cms.ctaCall}</CallButton>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="lead mt-0!">
              {t(
                "Most people don't know this is an option. A daughter who drives over every morning, a nephew who handles the shopping and the showers, a neighbor who has been checking in for years: that person can often be hired, trained, and paid as the official attendant.",
                "La mayoría de la gente no sabe que esto es una opción. Una hija que pasa conduciendo todas las mañanas, un sobrino que se encarga de las compras y las duchas, un vecino que ha estado pendiente durante años: esa persona a menudo puede ser contratada, capacitada y pagada como el asistente oficial."
              )}
            </p>
            <p className="lead">
              <b>
                {t(
                  "We have been doing this for over a decade.",
                  "Llevamos más de una década haciendo esto."
                )}
              </b>
            </p>
          </div>
          <div className="panel panel-gold">
            <h2 className="text-[1.875rem]">{cms.asideTitle}</h2>
            <Checks items={weHandle} />
            <p className="mt-5!">
              {t(
                "The caregiver becomes our employee. The family keeps the person they trust.",
                "El cuidador se convierte en nuestro empleado. La familia conserva a la persona en la que confía."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap split">
          <div>
            <h2>{t("Who can be paid", "Quién puede recibir un pago")}</h2>
            <Checks items={whoCanBePaid} columns={2} />
            <p className="mt-6">
              {t(
                "Some restrictions apply depending on which program the person is enrolled in. We will tell you exactly where you stand before anyone gets their hopes up.",
                "Nota: Se aplican algunas restricciones según el programa en el que esté inscrito el cliente. Le diremos exactamente dónde se encuentra antes de crear falsas expectativas."
              )}
            </p>
          </div>
          <div>
            <h2>{t("What it takes", "Lo que se requiere")}</h2>
            <Checks items={requirements} />
            <p className="mt-6">
              {t(
                "We walk you through all of it.",
                "Nosotros le guiamos en todo el proceso."
              )}
            </p>
          </div>
        </div>
      </section>

      <Band
        title={t(
          "Find out if this is available to you",
          "Averigüe si esto está disponible para usted"
        )}
        text={
          <>
            {t("Call ", "Llame al ")}
            <a href={PHONE_HREF}>{PHONE}</a>.
            {t(
              " We will look at the program the person is enrolled in and tell you honestly whether this works for your family.",
              " Revisaremos el programa en el que está inscrito el cliente y le diremos honestamente si esto funciona para su familia."
            )}
          </>
        }
      >
        <CallButton kind="blue">{t(`Call ${PHONE}`, `Llamar al ${PHONE}`)}</CallButton>
        <Button href="/contact" kind="line">
          {t("Contact us", "Contáctenos")}
        </Button>
      </Band>

      <CmsCustomSections pageSlug="services/get-paid-to-care-for-a-loved-one" />
    </div>
  );
}
