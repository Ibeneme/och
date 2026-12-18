"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useSiteForms } from "@/src/context/CmsContext";
import FormSecurityNote from "@/src/components/FormSecurityNote";

function appendSourcePage(baseUrl: string, sourcePath: string): string {
  if (!baseUrl) return "";
  if (!sourcePath || baseUrl.includes("source_page=")) return baseUrl;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}source_page=${encodeURIComponent(sourcePath)}`;
}

function extractJotformId(url: string): string | null {
  const m = url.match(/jotform\.com\/(\d+)/);
  return m ? m[1] : null;
}

export default function RequestCareEmbed({ sourcePage }: { sourcePage?: string }) {
  const pathname = usePathname();
  const path = sourcePage ?? pathname ?? "";
  const forms = useSiteForms();
  const baseUrl = forms.requestCareFormUrl || "https://form.jotform.com/262855342857165";
  const height = forms.requestCareFormHeight || "690px";
  const formId = extractJotformId(baseUrl);
  const iframeId = formId ? `JotFormIFrame-${formId}` : "RequestCareFormEmbed";

  useEffect(() => {
    if (!formId) return;
    const script = document.createElement("script");
    script.src = "https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js";
    script.async = true;
    document.body.appendChild(script);
    script.onload = () => {
      const w = window as unknown as {
        jotformEmbedHandler?: (selector: string, base: string) => void;
      };
      w.jotformEmbedHandler?.(
        `iframe[id='${iframeId}']`,
        "https://form.jotform.com/"
      );
    };

    const onMessage = (event: MessageEvent) => {
      if (
        event.origin.includes("jotform.com") &&
        typeof event.data === "string" &&
        event.data.includes("action=submissionCompleted")
      ) {
        const w = window as unknown as {
          gtag?: (...args: unknown[]) => void;
        };
        w.gtag?.("event", "request_care_form_submitted", {
          event_category: "Conversion",
          non_interaction: false,
        });
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      script.parentNode?.removeChild(script);
      window.removeEventListener("message", onMessage);
    };
  }, [formId, iframeId]);

  return (
    <>
      <iframe
        id={iframeId}
        title="Request Care"
        onLoad={() => window.parent.scrollTo(0, 0)}
        allowTransparency={true}
        allow="geolocation; microphone; camera; fullscreen; payment"
        src={appendSourcePage(baseUrl, path)}
        frameBorder="0"
        style={{ minWidth: "100%", maxWidth: "100%", height, border: "none" }}
        scrolling="no"
      />
      <FormSecurityNote />
    </>
  );
}
