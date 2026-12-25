"use client";

import { useEffect, useRef } from "react";
import FormSecurityNote from "@/src/components/FormSecurityNote";

type JotformWindow = Window & {
  jotformEmbedHandler?: (selector: string, base: string) => void;
  gtag?: (...args: unknown[]) => void;
};

/** Tells Jotform which page the form was sent from. */
export function withSourcePage(url: string, sourcePage: string): string {
  if (!url || !sourcePage || url.includes("source_page=")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}source_page=${encodeURIComponent(sourcePage)}`;
}

/**
 * A Jotform form in a page. Jotform's script sizes the frame to fit the form.
 * When a form is sent we count that it happened; no answers are read or shared.
 */
export default function JotformEmbed({
  url,
  height,
  title,
  analyticsEvent,
  lazy = false,
}: {
  url: string;
  height: string;
  title: string;
  analyticsEvent?: string;
  /** Wait to load the form until the visitor is near it. */
  lazy?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const formId = url.match(/jotform\.com\/(\d+)/)?.[1];
  const frameId = formId ? `JotFormIFrame-${formId}` : "JotFormIFrame";

  useEffect(() => {
    if (!formId) return;
    const w = window as JotformWindow;
    const script = document.createElement("script");
    script.src = "https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js";
    script.async = true;
    script.onload = () =>
      w.jotformEmbedHandler?.(`iframe[id='${frameId}']`, "https://form.jotform.com/");
    document.body.appendChild(script);

    let lastHeight = 0;
    // The thank-you message is far shorter than the form, so without this the
    // visitor is left looking at the footer. Instant, because the page is
    // changing height at the same moment.
    const showThankYou = () =>
      box.current?.scrollIntoView({ block: "start", behavior: "instant" });

    const onMessage = (event: MessageEvent) => {
      if (!event.origin.includes("jotform.com")) return;
      const { data } = event;

      // Jotform's height leaves no room for its HIPAA badge, which then covers
      // the Send button. The box holds the extra room because Jotform's script
      // swaps in its own copy of the frame.
      const height =
        typeof data === "string" && data.match(new RegExp(`^setHeight:(\\d+):${formId}$`))?.[1];
      if (height) {
        box.current?.style.setProperty("--form-height", `${height}px`);
        // Backup for the signal below: only sending the form shrinks it this much.
        if (Number(height) < lastHeight / 2) showThankYou();
        lastHeight = Number(height);
      }

      // Jotform now sends an object; older forms sent text.
      const sent =
        typeof data === "string"
          ? data.includes("action=submissionCompleted")
          : data?.action === "submission-completed";
      if (sent) {
        showThankYou();
        if (analyticsEvent) {
          w.gtag?.("event", analyticsEvent, {
            event_category: "Conversion",
            non_interaction: false,
          });
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      script.remove();
      window.removeEventListener("message", onMessage);
    };
  }, [formId, frameId, analyticsEvent]);

  return (
    <div>
      <div ref={box} className="frame scroll-mt-32">
        <iframe
          id={frameId}
          title={title}
          src={url}
          loading={lazy ? "lazy" : undefined}
          allow="geolocation; microphone; camera; fullscreen; payment"
          scrolling="no"
          className="block w-full border-0"
          style={{ height }}
        />
      </div>
      <FormSecurityNote />
    </div>
  );
}
