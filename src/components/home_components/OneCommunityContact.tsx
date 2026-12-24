"use client";

import { Mail, Phone, Printer } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import { Disc } from "@/src/components/ui";
import ZipConfirmation from "@/src/components/service-area/ZipConfirmation";
import { useCmsSection, useSiteIdentity } from "@/src/context/CmsContext";
import { COUNTIES, COUNTY_COUNT, SERVICE_AREA_PATH } from "@/src/constants/serviceArea";

export const defaultContact = {
  en: {
    heading: "Reach a real person.",
    description:
      "Our intake team answers referrals, scheduling questions, and general inquiries Monday through Friday, 9:00 a.m. to 5:00 p.m.",
    callLabel: "Call intake",
    callNumber: "(972) 325-1598, ext. 1",
    faxLabel: "Fax a referral",
    faxNumber: "972-674-2923",
    emailLabel: "Email us",
    emailAddress: "intake@onechh.com",
    officeLocation: "Office location",
    hoursText: "Mon–Fri, 9:00 AM – 5:00 PM",
    appointmentOnly: "Office visits by appointment only",
    communitiesServed: "Communities we serve",
    seeAllCounties: `See all ${COUNTY_COUNT} counties we serve →`,
    teamTitle: "Join our care team",
    teamDesc:
      "Certified nurse aides and home health aides are invited to join our talent network for home care assignments across the metroplex.",
    applyBtn: "Apply as a CNA",
  },
  es: {
    heading: "Comuníquese con una persona real.",
    description:
      "Nuestro equipo de admisión responde a referencias, preguntas de programación y consultas generales de lunes a viernes, de 9:00 a.m. a 5:00 p.m.",
    callLabel: "Llamar a admisión",
    callNumber: "(972) 325-1598, ext. 1",
    faxLabel: "Enviar referencia por fax",
    faxNumber: "972-674-2923",
    emailLabel: "Envíenos un correo electrónico",
    emailAddress: "intake@onechh.com",
    officeLocation: "Ubicación de la oficina",
    hoursText: "Lun–Vie, 9:00 AM – 5:00 PM",
    appointmentOnly: "Visitas a la oficina solo con cita previa",
    communitiesServed: "Comunidades a las que servimos",
    seeAllCounties: `Ver los ${COUNTY_COUNT} condados que atendemos →`,
    teamTitle: "Únase a nuestro equipo de atención",
    teamDesc:
      "Se invita a auxiliares de enfermería certificados (CNA) y asistentes de salud en el hogar a unirse a nuestra red de talento para trabajos de atención en el hogar en todo el área metropolitana.",
    applyBtn: "Aplicar como CNA",
  },
};

export default function OneCommunityContact() {
  const site = useSiteIdentity();
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "contact-intake",
    defaultContact
  );

  if (!visible) return null;

  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(
    `${site.addressStreet}, ${site.addressCity}, ${site.addressState} ${site.addressZip}`
  )}`;
  // "(972) 325-1598, ext. 1" -> "tel:+19723251598,1" (the comma makes the phone dial the extension)
  const callText = t.callNumber || site.intakePhone;
  const digits = callText.split(/ext/i)[0].replace(/[^0-9]/g, "").slice(-10);
  const ext = callText.match(/ext\.?\s*(\d+)/i)?.[1];

  return (
    <section data-cms-section={sectionKey} id="contact" className="sec">
      <div className="wrap">
        <h2>{t.heading}</h2>
        <p className="lead">{t.description}</p>

        <ul className="ways">
          <li>
            <a href={`tel:+1${digits}${ext ? `,${ext}` : ""}`}>
              <Disc icon={Phone} />
              <span>
                {t.callLabel}
                <b>{t.callNumber}</b>
              </span>
            </a>
          </li>
          <li>
            <div>
              <Disc icon={Printer} />
              <span>
                {t.faxLabel}
                <b>{t.faxNumber}</b>
              </span>
            </div>
          </li>
          <li>
            <a href={`mailto:${t.emailAddress}`}>
              <Disc icon={Mail} />
              <span>
                {t.emailLabel}
                <b>{t.emailAddress}</b>
              </span>
            </a>
          </li>
        </ul>

        <div className="cols-3 mt-12! gap-10!">
          <div className="stack">
            <h3>{t.officeLocation}</h3>
            <p>
              <a href={mapUrl} target="_blank" rel="noreferrer">
                {site.addressStreet}
                <br />
                {site.addressCity}, {site.addressState} {site.addressZip}
              </a>
            </p>
            <p>{t.appointmentOnly}</p>
            <p>{t.hoursText}</p>
          </div>
          <div className="stack">
            <h3>{t.communitiesServed}</h3>
            <p>{COUNTIES.map((c) => c.name).join(", ")}</p>
            <p>
              <Link href={SERVICE_AREA_PATH}>{t.seeAllCounties.replace(/\s*→$/, "")}</Link>
            </p>
            <ZipConfirmation />
          </div>
          <div className="stack">
            <h3>{t.teamTitle}</h3>
            <p>{t.teamDesc}</p>
            <p>
              <Link href="/careers/cna-home-health-aide-application">{t.applyBtn}</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
