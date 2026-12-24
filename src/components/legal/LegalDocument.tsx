import type { ReactNode } from "react";
import Link from "@/src/components/LocaleLink";

export type TocItem = { id: string; label: string };

/** Page layout for policies and notices: contents on the side, text beside it. */
export default function LegalDocument({
  title,
  lastUpdated,
  toc,
  lang,
  titleLang,
  notice,
  lastUpdatedLabel = "Last updated:",
  contentsLabel = "Contents",
  children,
}: {
  title: string;
  lastUpdated: string;
  toc: TocItem[];
  lang?: "en" | "es";
  /** Language of the heading when it differs from the page text. */
  titleLang?: "en" | "es";
  /** Short note shown above everything else (e.g. "this page is in English"). */
  notice?: ReactNode;
  lastUpdatedLabel?: string;
  contentsLabel?: string;
  children: ReactNode;
}) {
  return (
    <div lang={lang}>
      <section className="hero-plain">
        <div className="wrap">
          <h1 lang={titleLang}>{title}</h1>
          <p className="lead">
            {lastUpdatedLabel} <b>{lastUpdated}</b>
          </p>
          {notice && (
            <div role="note" className="note mt-6">
              {notice}
            </div>
          )}
        </div>
      </section>

      <div className="sec">
        <div className="wrap legal">
          <aside className="print:hidden">
            <nav aria-label={contentsLabel}>
              <p>{contentsLabel}</p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <article className="doc">{children}</article>
        </div>
      </div>
    </div>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

export const Bullets = ({ items }: { items: ReactNode[] }) => (
  <ul>
    {items.map((i, n) => (
      <li key={n}>{i}</li>
    ))}
  </ul>
);

export const ExtLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/** Reminder shown in place of legal text that still has to be supplied. */
export const Pending = ({ what }: { what: string }) => (
  <p className="note">
    <b>PASTE VERBATIM: {what}</b>
  </p>
);

/** Turns "[words](/path)" inside a text string into a real link. */
export function withLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}
