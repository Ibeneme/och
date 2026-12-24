"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/src/context/LanguageContext";
import { useSiteForms } from "@/src/context/CmsContext";
import JotformEmbed, { withSourcePage } from "@/src/components/JotformEmbed";

/** The Request Care form. The address and height come from /admin/forms. */
export default function RequestCareEmbed({
  sourcePage,
  lazy,
}: {
  sourcePage?: string;
  lazy?: boolean;
}) {
  const { language } = useLanguage();
  const pathname = usePathname();
  const forms = useSiteForms();

  return (
    <JotformEmbed
      url={withSourcePage(
        forms.requestCareFormUrl || "https://form.jotform.com/262855342857165",
        sourcePage ?? pathname ?? ""
      )}
      height={forms.requestCareFormHeight || "690px"}
      title={language === "es" ? "Solicitar atención" : "Request Care"}
      analyticsEvent="request_care_form_submitted"
      lazy={lazy}
    />
  );
}
