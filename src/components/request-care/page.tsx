"use client";

import RequestCareEmbed from "@/src/components/RequestCareEmbed";
import { CallButton, Steps } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";

const DEFAULT_COPY = {
  en: {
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
    title: "Solicitar atención domiciliaria",
    subtitle:
      "Complete el formulario seguro a continuación y un miembro de nuestro equipo se comunicará con usted dentro de un día hábil.",
    nextTitle: "Qué sigue",
    next1Title: "Usted envía el formulario",
    next1Desc: "Díganos quién necesita atención y cómo contactarle.",
    next2Title: "Le llamamos",
    next2Desc:
      "Nuestro equipo de admisiones le llama dentro de un día hábil.",
    next3Title: "Hablamos de las opciones",
    next3Desc: "Revisamos la atención adecuada y los próximos pasos.",
    needNow: "¿Necesita hablar con alguien ahora?",
    hours: "Lunes a viernes, 9:00 a.m.–5:00 p.m.",
  },
};

function OfficeInfo() {
  const { language } = useLanguage();
  const site = useSiteIdentity();
  const es = language === "es";
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(
    `${site.addressStreet}, ${site.addressCity}, ${site.addressState} ${site.addressZip}`
  )}`;

  return (
    <div className="stack">
      <h2 className="text-[1.875rem]">{es ? "Nuestra oficina" : "Our office"}</h2>
      <p>
        {es
          ? "3560 Quannah Drive, Grand Prairie, TX 75052. Visitas solo con cita previa."
          : "3560 Quannah Drive, Grand Prairie, TX 75052. Visits by appointment only."}{" "}
        <a href={mapUrl} target="_blank" rel="noopener noreferrer">
          {es ? "Cómo llegar" : "Get directions"}
        </a>
      </p>
      <p>
        {es ? "Teléfono: " : "Phone: "}
        <a href="tel:+19723251598">(972) 325-1598</a>
        {es
          ? " — Ext. 1 Admisión y referencias · Ext. 2 Servicios al cliente (24 horas) · Ext. 3 Empleos · Ext. 4 Recursos humanos"
          : " — Ext. 1 Intake & referrals · Ext. 2 Client services (24 hours) · Ext. 3 Careers · Ext. 4 Human resources"}
      </p>
      <p>Fax: 972-674-2923</p>
      <p>
        {es ? "Correo electrónico: " : "Email: "}
        <a href="mailto:info@onechh.com">info@onechh.com</a>
      </p>
      <p>
        {es
          ? "Horario de oficina: de lunes a viernes, de 9:00 a.m. a 5:00 p.m."
          : "Office hours: Monday through Friday, 9:00 a.m. to 5:00 p.m."}
      </p>
      <p>
        {es
          ? "Para solicitudes de expedientes, verificación de empleo u otras preguntas generales, llame al (972) 325-1598 o escriba a info@onechh.com."
          : "For records requests, employment verification, or other general questions, call (972) 325-1598 or email info@onechh.com."}
      </p>
    </div>
  );
}

/** Also used for /contact, which passes sourcePage="/contact" so the two pages' submissions can be told apart. */
export default function RequestCarePage({
  sourcePage = "/request-care",
}: {
  sourcePage?: string;
}) {
  const { data: t, sectionKey } = useCmsSection("request-care", "main", DEFAULT_COPY);
  const isContact = sourcePage === "/contact";

  return (
    <div data-cms-section={sectionKey}>
      <section className="hero-plain">
        <div className="wrap split split-form items-end">
          <div>
            <h1>{t.title}</h1>
            <p className="lead">{t.subtitle}</p>
          </div>
          <div>
            <h2 className="text-2xl tracking-normal">{t.needNow}</h2>
            <div className="acts mt-3!">
              <CallButton kind="blue">(972) 325-1598, ext. 1</CallButton>
            </div>
            <p className="mt-3">{t.hours}</p>
          </div>
        </div>
      </section>

      <section className="sec pt-12!">
        <div className="wrap split split-form">
          {/* On Contact the office details come first, so phones show them above the long form. */}
          <div className={isContact ? "min-[801px]:order-2" : "order-2"}>
            <div className="grid gap-10">
              {isContact && <OfficeInfo />}
              <div className="panel panel-gold">
                <h2 className="text-[1.875rem]">{t.nextTitle}</h2>
                <Steps
                  items={[
                    { title: t.next1Title, desc: t.next1Desc },
                    { title: t.next2Title, desc: t.next2Desc },
                    { title: t.next3Title, desc: t.next3Desc },
                  ]}
                />
              </div>
            </div>
          </div>
          <RequestCareEmbed sourcePage={sourcePage} />
        </div>
      </section>

      <CmsCustomSections pageSlug="request-care" />
    </div>
  );
}
