"use client";

import { useLanguage } from "@/src/context/LanguageContext";

/** One line shown directly below every embedded Jotform form. */
export default function FormSecurityNote() {
  const { language } = useLanguage();
  return (
    <p className="mt-4 text-center text-xs leading-relaxed text-[#07162C]/60">
      {language === "es"
        ? "Su información se envía de forma segura a One Community Home Health a través de un proveedor de formularios que cumple con HIPAA."
        : "Your information is sent securely to One Community Home Health through a HIPAA-compliant form provider."}
    </p>
  );
}
