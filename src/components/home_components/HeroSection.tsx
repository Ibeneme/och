"use client";

import {
  ChevronRight,
  HandCoins,
  HeartHandshake,
  Stethoscope,
  Users,
} from "lucide-react";
import { HousePhoto, SmartLink } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import { defaultCore, type ServiceCardItem } from "./CoreSection";
import { defaultContact } from "./OneCommunityContact";

const GET_PAID_HREF = "/services/get-paid-to-care-for-a-loved-one";

const defaultHero = {
  en: {
    title: "Helping you stay where you belong",
    subtitle:
      "Compassionate, professional home health care across the Dallas-Fort Worth Metroplex — individualized plans of care, coordinated with your physicians, delivered where you’re most comfortable: home.",
    legacy:
      "JACOP Healthcare Services, Inc., serving clients since 2010, is now doing business as One Community Home Health.",
    requestCare: "Request Care",
    requestCareHref: "/request-care",
    referPatient: "Refer a Patient",
    referPatientHref: "/referrals",
    needHeading: "How can we help you?",
    photo: "/images/hero.jpg",
  },
  es: {
    title: "Ayudándole a quedarse donde pertenece",
    subtitle:
      "Cuidado de salud a domicilio compasivo y profesional en todo el Metroplex de Dallas-Fort Worth: planes de atención individualizados, coordinados con sus médicos y entregados donde se siente más cómodo: su hogar.",
    legacy:
      "JACOP Healthcare Services, Inc., que atiende a clientes desde 2010, ahora opera bajo el nombre de One Community Home Health.",
    requestCare: "Solicitar Cuidado",
    requestCareHref: "/request-care",
    referPatient: "Referir a un Paciente",
    referPatientHref: "/referrals",
    needHeading: "¿Cómo podemos ayudarle?",
    photo: "/images/hero.jpg",
  },
};

export default function HeroSection() {
  const { data: t, visible, sectionKey } = useCmsSection("home", "hero", defaultHero);
  // Two of the four buttons reuse wording from sections further down the page.
  const { data: core } = useCmsSection("home", "core-services", defaultCore);
  const { data: contact } = useCmsSection("home", "contact-intake", defaultContact);

  if (!visible) return null;

  const getPaid = (core.attendantServices as ServiceCardItem[]).find(
    (s) => s.href === GET_PAID_HREF
  );
  const needs = [
    { icon: HeartHandshake, label: t.requestCare, href: t.requestCareHref },
    { icon: Stethoscope, label: t.referPatient, href: t.referPatientHref },
    ...(getPaid ? [{ icon: HandCoins, label: getPaid.title, href: GET_PAID_HREF }] : []),
    { icon: Users, label: contact.teamTitle, href: "/careers" },
  ];

  return (
    <section data-cms-section={sectionKey} className="hero hero-home">
      <div className="wrap">
        <div className="hero-say">
          <h1>{t.title}</h1>
          <p className="lead">{t.subtitle}</p>
          <p className="legacy">{t.legacy}</p>
        </div>
        <HousePhoto src={t.photo} />
        <div className="hero-card">
          <h2>{t.needHeading}</h2>
          <ul className="need">
            {needs.map(({ icon: Icon, label, href }, i) => (
              <li key={href}>
                <SmartLink href={href} className={i === 0 ? "first" : undefined}>
                  <Icon size={32} aria-hidden />
                  <span>{label}</span>
                  <ChevronRight size={24} aria-hidden />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
