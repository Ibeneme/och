"use client";

import { Printer } from "lucide-react";
import { Band, Button, CallButton, PageHero } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import transportData from "@/src/locales/resources/transportation-data.json";

export default function RidesResourcePage() {
  const { language } = useLanguage();
  const lang = language === "es" ? "es" : "en";

  const toc = [
    {
      id: "start-here",
      label:
        lang === "es"
          ? "Empiece aquí: ¿cuál aplica para usted?"
          : "Start here: which one applies to you?",
    },
    {
      id: "medicaid-plans",
      label:
        lang === "es"
          ? "Si tiene un plan de salud de Medicaid en Texas"
          : "If you have a Texas Medicaid health plan",
    },
    {
      id: "mtp",
      label:
        lang === "es"
          ? "Si tiene Medicaid en Texas sin plan de salud"
          : "If you have Texas Medicaid but no health plan",
    },
    {
      id: "coverage",
      label:
        lang === "es"
          ? "Qué cubre realmente el beneficio de transporte"
          : "What the Medicaid ride benefit actually covers",
    },
    {
      id: "itp",
      label:
        lang === "es"
          ? "Un familiar o amigo puede recibir pagos por conducir"
          : "A family member or friend can be paid to drive you",
    },
    {
      id: "scheduling",
      label:
        lang === "es"
          ? "Con cuánta anticipación debe llamar"
          : "How far ahead do I have to call?",
    },
    {
      id: "veterans",
      label: lang === "es" ? "Si usted es veterano" : "If you are a veteran",
    },
    {
      id: "other",
      label:
        lang === "es"
          ? "Si ninguno de estos le cubre"
          : "If none of these cover you",
    },
  ];

  return (
    <div>
      <PageHero
        title={
          lang === "es"
            ? "Cómo obtener transporte para citas médicas en Texas"
            : "How to get a ride to your medical appointments"
        }
      >
        <p className="lead">
          {lang === "es" ? "Última verificación:" : "Last verified:"}{" "}
          {transportData.lastVerified}
        </p>
        <div className="acts print:hidden">
          <button type="button" className="btn btn-blue" onClick={() => window.print()}>
            <Printer size={22} aria-hidden />
            {lang === "es" ? "Imprimir Guía" : "Print Guide"}
          </button>
          <Button href="/resources" kind="line">
            {lang === "es" ? "Volver a Recursos" : "Back to Resources"}
          </Button>
        </div>
      </PageHero>

      <div className="sec">
        <div className="wrap legal">
          <aside>
            <nav aria-label={lang === "es" ? "Contenido de la Guía" : "Table of Contents"}>
              <h2>{lang === "es" ? "Contenido de la Guía" : "Table of Contents"}</h2>
              <ol>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="doc">
            <div className="note">
              <p>
                {lang === "es"
              ? "One Community Home Health no proporciona transporte. Creamos esta página porque nuestros clientes nos consultan al respecto todas las semanas. Todo lo indicado a continuación es un programa administrado por terceros. Use los números telefónicos para comunicarse directamente con ellos."
              : "One Community Home Health does not provide transportation. We put this page together because our clients ask us about it every week. Everything below is a program run by someone else. Use the phone numbers to reach them directly."}
              </p>
            </div>
            <p>
              {lang === "es"
              ? "Perder citas médicas por no poder trasladarse es una de las razones más comunes por las que las personas terminan en el hospital. En Texas, hay más ayuda disponible de la que muchas familias imaginan, y en varios programas, un familiar o amigo puede recibir un pago por conducir."
              : "Missing appointments because you cannot get there is one of the most common reasons people end up in the hospital. In Texas, there is more help available than most families know about — and in several programs, a family member or friend can be paid to do the driving."}
            </p>
            <section id="start-here">
          <h2>
            {lang === "es"
              ? "Empiece aquí: ¿cuál aplica para usted?"
              : "Start here: which one applies to you?"}
          </h2>
          <div className="rows">
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    {lang === "es" ? "Si usted tiene..." : "If you have..."}
                  </th>
                  <th scope="col">{lang === "es" ? "Llame a" : "Call"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    {lang === "es"
                      ? "Una tarjeta de plan de salud de Medicaid (STAR+PLUS, STAR, STAR Kids, STAR Health)"
                      : "A Medicaid health plan card (STAR+PLUS, STAR, STAR Kids, STAR Health)"}
                  </td>
                  <td>
                    {lang === "es"
                      ? "La línea de transporte de su plan — ver tabla abajo"
                      : "Your health plan's ride line — see the table below"}
                  </td>
                </tr>
                <tr>
                  <td>
                    {lang === "es"
                      ? "Medicaid de Texas sin tarjeta de plan de salud"
                      : "Texas Medicaid with no health plan card"}
                  </td>
                  <td>
                    <a href={`tel:${transportData.mtp.phone}`}>
                      {transportData.mtp.phoneDisplay}
                    </a>{" "}
                    (
                    {lang === "es"
                      ? "Programa de Transporte Médico del Estado"
                      : "Medical Transportation Program"}
                    )
                  </td>
                </tr>
                <tr>
                  <td>
                    {lang === "es"
                      ? "Atención médica de VA y la cita es en una instalación de VA"
                      : "VA health care and the appointment is at a VA facility"}
                  </td>
                  <td>
                    {lang === "es"
                      ? "Programa de Transporte de Veteranos — ver abajo"
                      : "The Veterans Transportation Program — see below"}
                  </td>
                </tr>
                <tr>
                  <td>
                    {lang === "es"
                      ? "Solo Medicare, o sin cobertura"
                      : "Medicare only, or no coverage"}
                  </td>
                  <td>
                    {lang === "es"
                      ? "Ver 'Si ninguno de estos le cubre' abajo"
                      : "See 'If none of these cover you' below"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            {lang === "es"
              ? "Si no está seguro de cuál tiene, mire el frente de su tarjeta de seguro. Si aparece el nombre y logotipo de un plan de salud (Superior, Molina, Wellpoint, UnitedHealthcare, Aetna), usted está en atención administrada (managed care) y debe llamar al plan."
              : "If you are not sure which you have, look at the front of your insurance card. If there is a health plan's name and logo on it — Superior, Molina, Wellpoint, UnitedHealthcare, Aetna — you are in managed care and you call the plan."}
          </p>
        </section>

        <section id="medicaid-plans">
          <h2>
            {lang === "es"
              ? "Si tiene un plan de salud de Medicaid en Texas"
              : "If you have a Texas Medicaid health plan"}
          </h2>
          <p>
            {lang === "es"
              ? "Los viajes a atención médica cubiertos son un beneficio de su plan sin copago. El beneficio se llama Transporte Médico No de Emergencia (NEMT)."
              : "Rides to covered medical care are a benefit of your plan. There is no copay. The benefit is called Nonemergency Medical Transportation, or NEMT."}
          </p>

          <h3>
            {lang === "es"
              ? "Llame a su plan para reservar:"
              : "Call your plan to book:"}
          </h3>

          <div className="rows">
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    {lang === "es" ? "Plan de Salud" : "Health plan"}
                  </th>
                  <th scope="col">
                    {lang === "es"
                      ? "Teléfono para reservar"
                      : "Call to book a ride"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {transportData.plans.map((plan) => (
                  <tr key={plan.id}>
                    <td>{plan.name}</td>
                    <td>
                      <a href={`tel:${plan.bookingNumber}`}>
                        {plan.bookingNumberDisplay}
                      </a>
                      {"statusNumber" in plan && plan.statusNumber ? (
                        <div>
                          {lang === "es" ? "¿Dónde está mi viaje? " : "Where’s my ride? "}
                          <a href={`tel:${plan.statusNumber}`}>
                            {plan.statusNumberDisplay}
                          </a>
                        </div>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            {lang === "es"
              ? "TTY: marque 711 para cualquiera de estos, excepto Wellpoint — su línea TTY es 1-855-823-8587."
              : "TTY: dial 711 for any of these, except Wellpoint — Wellpoint's TTY line is 1-855-823-8587."}
          </p>
          <p>
            {lang === "es"
              ? "Cuándo llamar. Superior y UnitedHealthcare toman llamadas de lunes a viernes, de 8:00 a.m. a 5:00 p.m. Los demás varían y algunos atienden las 24 horas. Si se comunica con una grabación, intente nuevamente la siguiente mañana hábil."
              : "When to call. Superior and UnitedHealthcare take booking calls Monday through Friday, 8:00 a.m. to 5:00 p.m. The others vary and some are open around the clock. If you reach a recording, try again the next business morning."}
          </p>
        </section>

        <section id="mtp">
          <h2>
            {lang === "es"
              ? "Si tiene Medicaid en Texas sin plan de salud"
              : "If you have Texas Medicaid but no health plan"}
          </h2>
          <p>
            {lang === "es"
              ? "Usted es atendido por el Programa de Transporte Médico (MTP) del estado."
              : "You are served by the state's Medical Transportation Program (MTP)."}
          </p>
          <p>
            {lang === "es" ? "Llame al" : "Call"}{" "}
            <a href={`tel:${transportData.mtp.phone}`}>
              {transportData.mtp.phoneDisplay}
            </a>{" "}
            —{" "}
            {lang === "es"
              ? "que deletrea 1-877-MED-TRIP. TDD 1-800-735-2989. Lunes a viernes, de 8:00 a.m. a 5:00 p.m. Centro."
              : "that spells 1-877-MED-TRIP. TDD 1-800-735-2989. Monday through Friday, 8:00 a.m. to 5:00 p.m. Central."}
          </p>
        </section>

        <section id="coverage">
          <h2>
            {lang === "es"
              ? "Qué cubre realmente el beneficio de transporte"
              : "What the Medicaid ride benefit actually covers"}
          </h2>
          <p>
            {lang === "es"
              ? "Ya sea que utilice un plan de salud o a través de MTP, el beneficio generalmente incluye:"
              : "Whether you go through a health plan or through MTP, the benefit generally includes:"}
          </p>
          <ul>
            <li>
              {lang === "es"
                ? "Un viaje hasta la puerta y de regreso: un automóvil, una camioneta para sillas de ruedas o lo que sus necesidades requieran"
                : "A ride to the door and back — a car, a wheelchair van, or whatever your needs require"}
            </li>
            <li>
              {lang === "es"
                ? "Pases de autobús o tren, cuando el transporte público funciona para el viaje"
                : "Bus or rail passes, where public transit works for the trip"}
            </li>
            <li>
              {lang === "es"
                ? "Reembolso de millaje a alguien que lo lleve (consulte la siguiente sección)"
                : "Mileage paid to someone who drives you — see the next section"}
            </li>
          </ul>
          <div className="note">
            <b>
              {lang === "es"
                ? "Un requisito a tener en cuenta:"
                : "One requirement to know about:"}
            </b>{" "}
            {lang === "es"
              ? "Estos programas son para personas que no tienen otra forma de llegar. Se le pedirá que confirme eso cuando llame."
              : "These programs are for people who have no other way to get there. You will be asked to confirm that when you call."}
          </div>
        </section>

        <section id="itp">
          <h2>
            {lang === "es"
              ? "Un familiar o amigo puede recibir pagos por conducir"
              : "A family member or friend can be paid to drive you"}
          </h2>
          <p>
            {lang === "es"
              ? "Esta es la parte que casi nadie conoce y, para muchas de nuestras familias, es la mejor respuesta."
              : "This is the part almost nobody knows about, and for a lot of our families it is the best answer."}
          </p>
          <p>
            {lang === "es"
              ? "Medicaid de Texas reembolsará el millaje a una persona que lo lleve en su propio automóvil al médico, dentista o farmacia. El programa llama a esa persona Participante de Transporte Individual (ITP)."
              : "Texas Medicaid will reimburse mileage to a person who drives you in their own car to the doctor, the dentist, or the drug store as an Individual Transportation Participant (ITP)."}
          </p>
        </section>

        <section id="scheduling">
          <h2>
            {lang === "es"
              ? "Con cuánta anticipación debe llamar"
              : "How far ahead do I have to call?"}
          </h2>
          <p>
            {lang === "es"
              ? "Al menos dos días hábiles antes de la cita. Días hábiles significa de lunes a viernes; una cita el lunes generalmente debe reservarse antes del miércoles anterior."
              : "At least two business days before the appointment. Business days means Monday through Friday — a Monday appointment usually needs to be booked by the Wednesday before."}
          </p>
        </section>

        <section id="veterans">
          <h2>
            {lang === "es" ? "Si usted es veterano" : "If you are a veteran"}
          </h2>
          <p>
            {lang === "es"
              ? "Existen dos programas separados de VA y usted podría calificar para ambos (VTP y Reembolso de Millaje por Beneficiary Travel)."
              : "Two separate VA programs exist — VTP for free rides and Beneficiary Travel for mileage reimbursement."}
          </p>
        </section>

        <section id="other">
          <h2>
            {lang === "es"
              ? "Si ninguno de estos le cubre"
              : "If none of these cover you"}
          </h2>
          <p>
            {lang === "es"
              ? "Considere paratránsito municipal, su Agencia del Área para Envejecimiento local, o marque 2-1-1 Texas para recursos comunitarios."
              : "Consider city paratransit, your local Area Agency on Aging, or dialing 2-1-1 Texas for available local resources."}
          </p>
        </section>
          </div>
        </div>
      </div>

      <Band
        title={
          lang === "es"
            ? "Podemos ayudarle a resolver esto"
            : "We can help you sort this out"
        }
        text={
          lang === "es"
            ? "Si usted es cliente de One Community o está pensando en serlo, nuestra oficina puede ayudarle a averiguar cuál de estas opciones aplica y qué solicitar."
            : "If you are a One Community client, or thinking about becoming one, our office can help you figure out which of these applies and what to ask for."
        }
      >
        <CallButton kind="blue">
          {lang === "es" ? "Llamar" : "Call"} (972) 325-1598, ext. 1
        </CallButton>
        <Button href="/request-care" kind="line">
          {lang === "es" ? "Solicitar atención" : "Request care"}
        </Button>
      </Band>
    </div>
  );
}
