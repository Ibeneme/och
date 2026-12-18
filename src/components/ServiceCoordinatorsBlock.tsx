"use client";

import { Phone, Mail, Printer } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";

/* "For service coordinators and case managers" block.
   Shown at the bottom of Personal Attendant Services and above the
   referral form on the Referrals page, so both stay word for word the same. */

const PHONE = "(972) 325-1598, ext. 1";
const PHONE_HREF = "tel:+19723251598,1";
const FAX = "972-674-2923";
const EMAIL = "intake@onechh.com";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading =
  "ohh-serif font-light leading-tight tracking-tight text-[#07162C]";
const card = "rounded-3xl border border-[#07162C]/10 bg-white p-6 sm:p-8";

export default function ServiceCoordinatorsBlock() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const t = (en: string, es: string) => (isSpanish ? es : en);

  return (
    <section className="py-12">
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
        <div className={`${card} space-y-4 lg:col-span-7`}>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#996515]">
            {t(
              "For service coordinators and case managers",
              "Para coordinadores de servicios y administradores de casos"
            )}
          </span>
          <h3
            className={`${heading} text-2xl font-medium tracking-tight sm:text-3xl`}
          >
            {t(
              "Provider referrals and MCO coordination",
              "Referencias de proveedores y coordinación MCO"
            )}
          </h3>
          <p className="text-sm leading-relaxed text-[#07162C]/75">
            {t(
              "One Community Home Health accepts personal attendant services, Community First Choice, Primary Home Care, and Community Attendant Services referrals across Collin, Dallas, Denton, Ellis, Johnson, Kaufman, Rockwall, and Tarrant counties.",
              "One Community Home Health acepta referencias de servicios de asistencia personal, Community First Choice, Primary Home Care y Community Attendant Services en los condados de Collin, Dallas, Denton, Ellis, Johnson, Kaufman, Rockwall y Tarrant."
            )}
          </p>
          <p className="text-sm leading-relaxed text-[#07162C]/75">
            {t(
              "We are contracted with Molina, Superior HealthPlan, and UnitedHealthcare Community Plan for STAR+PLUS, and we serve HHSC members directly. We use HHAeXchange for electronic visit verification.",
              "Estamos contratados con Molina, Superior HealthPlan y UnitedHealthcare Community Plan para STAR+PLUS, y atendemos a miembros de HHSC directamente. Utilizamos HHAeXchange para la verificación electrónica de visitas."
            )}
          </p>
        </div>

        <div className={`${card} self-start lg:col-span-5`}>
          <h4 className={`${heading} text-xl font-medium`}>
            {t("Send a referral", "Enviar referencia")}
          </h4>
          <ul className="mt-4 divide-y divide-[#07162C]/10 border-y border-[#07162C]/10 text-sm">
            <li>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 py-3.5 font-semibold text-[#07162C] transition-colors hover:text-[#996515]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                  <Phone size={14} aria-hidden />
                </span>
                {PHONE}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 py-3.5 font-semibold text-[#07162C] transition-colors hover:text-[#996515]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                  <Mail size={14} aria-hidden />
                </span>
                {EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3 py-3.5 font-semibold text-[#07162C]/85">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#07162C] text-[#E4B95A]">
                <Printer size={14} aria-hidden />
              </span>
              {t("Fax", "Fax")} {FAX}
            </li>
          </ul>
          <p className="mt-4 text-xs text-[#07162C]/60">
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
