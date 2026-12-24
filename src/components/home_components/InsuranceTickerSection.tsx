"use client";

import { Checks } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";

const defaultInsurance = {
  en: {
    heading: "Insurance and payment we accept",
    items: [
      "Medicare",
      "Texas Medicaid",
      "Molina Healthcare of Texas",
      "Superior HealthPlan",
      "UnitedHealthcare Community Plan",
      "Wellpoint Texas",
      "Aetna Better Health of Texas",
      "VA Community Care",
      "Private Pay",
    ],
  },
  es: {
    heading: "Seguros y pagos que aceptamos",
    items: [
      "Medicare",
      "Texas Medicaid",
      "Molina Healthcare of Texas",
      "Superior HealthPlan",
      "UnitedHealthcare Community Plan",
      "Wellpoint Texas",
      "Aetna Better Health of Texas",
      "VA Community Care",
      "Pago Privado",
    ],
  },
};

export default function InsuranceTickerSection() {
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "insurance-ticker",
    defaultInsurance
  );

  if (!visible) return null;

  return (
    <section data-cms-section={sectionKey} className="py-12">
      <div className="wrap">
        <h2 className="text-[1.625rem] tracking-normal">{t.heading}</h2>
        <Checks items={Array.isArray(t.items) ? t.items : []} columns={3} />
      </div>
    </section>
  );
}
