"use client";

import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";

/** One line shown directly below every embedded Jotform form. */
export default function FormSecurityNote() {
  const { language } = useLanguage();
  return (
    <p className="small mt-4 flex gap-3">
      <ShieldCheck size={24} aria-hidden className="mt-0.5 text-(--link)" />
      <span>
        {language === "es"
          ? "Su información se envía de forma segura a One Community Home Health a través de un proveedor de formularios que cumple con HIPAA."
          : "Your information is sent securely to One Community Home Health through a HIPAA-compliant form provider."}
      </span>
    </p>
  );
}
