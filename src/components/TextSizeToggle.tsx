"use client";

import { useSyncExternalStore } from "react";
import { ZoomIn } from "lucide-react";

/* "Larger text" button. Adds class "big" to <html>, which scales the whole page
   (see site.css). The choice is remembered on the visitor's own device. */

const KEY = "och-larger-text";

/** Runs before the page is drawn, so the text doesn't change size while loading. */
export const TEXT_SIZE_INIT_SCRIPT = `(function(){try{if(localStorage.getItem('${KEY}')==='1')document.documentElement.classList.add('big')}catch(e){}})();`;

const isBig = () => document.documentElement.classList.contains("big");

function subscribe(onChange: () => void) {
  const watcher = new MutationObserver(onChange);
  watcher.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => watcher.disconnect();
}

export default function TextSizeToggle({ label }: { label: string }) {
  const big = useSyncExternalStore(subscribe, isBig, () => false);

  const toggle = () => {
    const next = !isBig();
    document.documentElement.classList.toggle("big", next);
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {}
  };

  return (
    <button type="button" className="tool" aria-pressed={big} onClick={toggle}>
      <ZoomIn size={22} aria-hidden />
      {label}
    </button>
  );
}
