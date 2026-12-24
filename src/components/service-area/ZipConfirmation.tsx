"use client";

import { useLanguage } from "@/src/context/LanguageContext";
import { phoneWithExt, telWithExt } from "@/src/constants/phone";

/**
 * "Not sure if we cover your address?" line (A4 #4). Render it everywhere the
 * service area appears: homepage block, /service-area, and every city page.
 */
export default function ZipConfirmation({ className }: { className?: string }) {
  const { language } = useLanguage();
  const es = language === "es";

  return (
    <p className={className} data-zip-confirmation>
      {es
        ? "¿No está seguro de si cubrimos su dirección?"
        : "Not sure if we cover your address?"}{" "}
      <a href={telWithExt(1)}>
        {es ? "Llame al" : "Call"} {phoneWithExt(1)}
      </a>{" "}
      {es ? "y lo confirmamos en una sola llamada." : "and we'll confirm in one call."}
    </p>
  );
}
