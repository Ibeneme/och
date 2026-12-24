"use client";

import type { ReactNode } from "react";
import { Check, ChevronDown, Phone, type LucideIcon } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import { useLanguage } from "@/src/context/LanguageContext";
import photos from "@/src/constants/photos.json";

/* Shared building blocks for the public site. Styles: src/styles/site.css */

export const INTAKE_TEL = "tel:+19723251598,1";

/* ---------- Links and buttons ---------- */

/** Internal links keep the visitor's language; phone, email and outside links stay as they are. */
export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (!href.startsWith("/")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Button({
  href,
  kind = "blue",
  icon: Icon,
  children,
}: {
  href: string;
  kind?: "sun" | "blue" | "line";
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={`btn btn-${kind}`}>
      {Icon && <Icon size={22} aria-hidden />}
      <span>{children}</span>
    </SmartLink>
  );
}

/** Phone button. Dials intake (extension 1) unless told otherwise. */
export function CallButton({
  href = INTAKE_TEL,
  kind = "line",
  children,
}: {
  href?: string;
  kind?: "sun" | "blue" | "line";
  children: ReactNode;
}) {
  return (
    <Button href={href} kind={kind} icon={Phone}>
      {children}
    </Button>
  );
}

/* ---------- Pictures ---------- */

type PhotoInfo = {
  name: string;
  width: number;
  height: number;
  alt?: { en: string; es: string };
};
const PHOTOS = photos as Record<string, PhotoInfo>;

/**
 * Photo from /public/images. Known photos get small and large versions, so
 * phones download the small one, and a description for screen readers (both are
 * listed in src/constants/photos.json). Any other address, such as one set in
 * the CMS, shows as is.
 */
export function Photo({
  src,
  alt,
  sizes = "(max-width: 800px) 100vw, 38rem",
  className = "photo",
  priority = false,
}: {
  src: string;
  alt?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const { language } = useLanguage();
  const info = PHOTOS[src];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={info ? `/images/opt/${info.name}-1200.webp` : src}
      srcSet={
        info
          ? `/images/opt/${info.name}-640.webp 640w, /images/opt/${info.name}-1200.webp ${Math.min(1200, info.width)}w`
          : undefined
      }
      sizes={info ? sizes : undefined}
      width={info?.width}
      height={info?.height}
      alt={alt || info?.alt?.[language] || ""}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Photo in the shape of a house under a yellow roof line. Used once, at the top of a page. */
export function HousePhoto({ src, alt }: { src: string; alt?: string }) {
  return (
    <div className="house">
      <svg className="roof" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M30 272 L500 28 L970 272" vectorEffect="non-scaling-stroke" />
      </svg>
      <Photo src={src} alt={alt} className="" sizes="(max-width: 800px) 100vw, 34rem" priority />
    </div>
  );
}

/* ---------- Page sections ---------- */

/** Top of a page. With a photo it shows the house picture; without one it is a plain sky band. */
export function PageHero({
  title,
  lead,
  image,
  imageAlt,
  cardTitle,
  cardText,
  cardMore,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** White card that overlaps the bottom of the hero. */
  cardTitle?: ReactNode;
  cardText?: ReactNode;
  cardMore?: ReactNode;
  children?: ReactNode;
}) {
  const say = (
    <>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </>
  );
  if (!image) {
    return (
      <section className="hero-plain">
        <div className="wrap">{say}</div>
      </section>
    );
  }
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-say">{say}</div>
        <HousePhoto src={image} alt={imageAlt} />
        {(cardTitle || cardText || cardMore) && (
          <div className="hero-card">
            {cardTitle && <h2>{cardTitle}</h2>}
            {cardText && <p>{cardText}</p>}
            {cardMore}
          </div>
        )}
      </div>
    </section>
  );
}

/** Yellow band that asks for the next step. */
export function Band({
  title,
  text,
  children,
}: {
  title: ReactNode;
  text?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="acts">{children}</div>
      </div>
    </section>
  );
}

export function Checks({
  items,
  columns,
}: {
  items: ReactNode[];
  columns?: 2 | 3;
}) {
  return (
    <ul className={`checks ${columns ? `checks-${columns}` : ""}`}>
      {items.map((item, i) => (
        <li key={i}>
          <Check size={24} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Disc({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="disc" aria-hidden>
      <Icon size={28} />
    </span>
  );
}

export interface PointItem {
  title: ReactNode;
  desc?: ReactNode;
  icon?: LucideIcon;
}

/** Icon, title and a sentence, in columns. */
export function Points({
  items,
  columns = 2,
}: {
  items: PointItem[];
  columns?: 1 | 2 | 3;
}) {
  return (
    <ul className={`points points-${columns}`}>
      {items.map((item, i) => (
        <li key={i}>
          {item.icon && <Disc icon={item.icon} />}
          <div>
            <h3>{item.title}</h3>
            {item.desc && <p>{item.desc}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps, for things that happen in order. */
export function Steps({
  items,
  columns,
}: {
  items: { title: ReactNode; desc?: ReactNode }[];
  columns?: 3 | 4;
}) {
  return (
    <ol className={`steps ${columns ? `steps-${columns}` : ""}`}>
      {items.map((item, i) => (
        <li key={i}>
          <div>
            <h3>{item.title}</h3>
            {item.desc && <p>{item.desc}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One question or topic that opens when tapped. Wrap a group of these in <div className="acc">. */
export function Fold({
  title,
  lead,
  open = false,
  id,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  open?: boolean;
  id?: string;
  children: ReactNode;
}) {
  return (
    <details open={open} id={id}>
      <summary>
        <span>
          <h3>{title}</h3>
          {lead && <p>{lead}</p>}
        </span>
        <ChevronDown size={30} aria-hidden />
      </summary>
      <div>{children}</div>
    </details>
  );
}
