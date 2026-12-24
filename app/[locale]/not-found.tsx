"use client";

import { ChevronRight } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import { Button, CallButton } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { siteConfig } from "@/src/constants/siteConfig";

export default function NotFound() {
  const { language } = useLanguage();

  const t = {
    en: {
      errorCode: "Error 404",
      badge: "Page Not Found",
      title: "We couldn't find the page you're looking for.",
      description:
        "The link may be outdated, or the page may have been moved. Let us help you find your way back to safe care resources across North Texas.",
      homeBtn: "Return to Home",
      contactBtn: "Call Office Support",
      quickLinksTitle: "Looking for something specific?",
      linkCare: "Request Care",
      linkAbout: "Leadership Team",
      linkContact: "Contact & Locations",
      linkCareers: "Careers",
    },
    es: {
      errorCode: "Error 404",
      badge: "Página No Encontrada",
      title: "No pudimos encontrar la página que busca.",
      description:
        "Es posible que el enlace esté desactualizado o que la página haya sido movida. Permítanos ayudarle a regresar a nuestros recursos de atención médica.",
      homeBtn: "Volver al Inicio",
      contactBtn: "Llamar a la Oficina",
      quickLinksTitle: "¿Busca algo específico?",
      linkCare: "Solicitar Atención",
      linkAbout: "Equipo de Liderazgo",
      linkContact: "Contacto y Oficinas",
      linkCareers: "Empleos",
    },
  }[language];

  const links = [
    { href: "/request-care", label: t.linkCare },
    { href: "/about-us/leadership", label: t.linkAbout },
    { href: "/contact", label: t.linkContact },
    { href: "/careers", label: t.linkCareers },
  ];

  return (
    <>
      <section className="hero-plain">
        <div className="wrap">
          <h1>{t.title}</h1>
          <p className="lead">{t.description}</p>
          <div className="acts">
            <Button href="/" kind="sun">
              {t.homeBtn}
            </Button>
            <CallButton href={`tel:${siteConfig.contact.phoneTel}`}>
              {t.contactBtn}: {siteConfig.contact.phone}
            </CallButton>
          </div>
          <p className="small mt-6">
            {t.errorCode}: {t.badge}
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap-text">
          <h2>{t.quickLinksTitle}</h2>
          <ul className="linklist mt-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  <b>{l.label}</b>
                  <ChevronRight size={24} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
