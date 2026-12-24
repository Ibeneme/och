"use client";

import { Mail, Phone, Printer } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";

/* "For service coordinators and case managers" block.
   Shown at the bottom of Personal Attendant Services and above the
   referral form on the Referrals page, so both stay word for word the same. */

const PHONE = "(972) 325-1598, ext. 1";
const PHONE_HREF = "tel:+19723251598,1";
const FAX = "972-674-2923";
const EMAIL = "intake@onechh.com";

export default function ServiceCoordinatorsBlock() {
  const { language } = useLanguage();
  const t = (en: string, es: string) => (language === "es" ? es : en);

  return (
    <section className="sec">
      <div className="wrap split split-form">
        <div>
          <h2>
            {t(
              "Provider referrals and MCO coordination",
              "Referencias de proveedores y coordinación MCO"
            )}
          </h2>
          <p className="lead">
            <b>
              {t(
                "For service coordinators and case managers",
                "Para coordinadores de servicios y administradores de casos"
              )}
            </b>
          </p>
          <p className="mt-4">
            {t(
              "One Community Home Health accepts personal attendant services, Community First Choice, Primary Home Care, and Community Attendant Services referrals across Collin, Dallas, Denton, Ellis, Johnson, Kaufman, Rockwall, and Tarrant counties.",
              "One Community Home Health acepta referencias de servicios de asistencia personal, Community First Choice, Primary Home Care y Community Attendant Services en los condados de Collin, Dallas, Denton, Ellis, Johnson, Kaufman, Rockwall y Tarrant."
            )}
          </p>
          <p className="mt-4">
            {t(
              "We are contracted with Molina, Superior HealthPlan, and UnitedHealthcare Community Plan for STAR+PLUS, and we serve HHSC members directly. We use HHAeXchange for electronic visit verification.",
              "Estamos contratados con Molina, Superior HealthPlan y UnitedHealthcare Community Plan para STAR+PLUS, y atendemos a miembros de HHSC directamente. Utilizamos HHAeXchange para la verificación electrónica de visitas."
            )}
          </p>
        </div>
        <div className="panel">
          <h3>{t("Send a referral", "Enviar referencia")}</h3>
          <ul className="reach">
            <li>
              <Phone size={24} aria-hidden />
              <a href={PHONE_HREF}>{PHONE}</a>
            </li>
            <li>
              <Mail size={24} aria-hidden />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <Printer size={24} aria-hidden />
              <span>
                {t("Fax", "Fax")} {FAX}
              </span>
            </li>
          </ul>
          <p>
            {t(
              "We confirm receipt the same business day.",
              "Confirmamos recepción el mismo día hábil."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
