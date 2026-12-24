"use client";

import { Briefcase, Clock, Phone } from "lucide-react";
import {
  Band,
  Button,
  CallButton,
  Checks,
  Disc,
  PageHero,
  Photo,
  Points,
} from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { siteConfig } from "@/src/constants/siteConfig";
import content from "@/src/locales/resources/careers.json";

export default function CareersPage() {
  const { language } = useLanguage();
  const { data: t, sectionKey } = useCmsSection("careers", "main", content);
  // Spanish for the lines listed in the edits (item 65); other lines stay as they are.
  const es = (en: string, spanish: string) => (language === "es" ? spanish : en);

  const stats = [
    {
      label: es("Nurse-Founded Leadership", "Liderazgo fundado por una enfermera"),
      sub: es("Clinical Excellence", "Excelencia clínica"),
    },
    {
      label: es("Serving Clients Since 2010", "Sirviendo a clientes desde 2010"),
      sub: "Trusted Track Record",
    },
    {
      label: es("Individualized Care", "Atención individualizada"),
      sub: "Person-Centered Approach",
    },
    {
      label: "Dignity & Independence",
      sub: es("At-Home Living", "Vida en el hogar"),
    },
  ];

  const roles = [
    {
      role: es("Registered Nurses (RN)", "Enfermeras registradas (RN)"),
      desc: es(
        "Skilled nursing visits, care coordination & clinical leadership",
        "Visitas de enfermería especializada, coordinación de la atención y liderazgo clínico"
      ),
    },
    {
      role: es(
        "Licensed Vocational / Practical Nurses (LVN/LPN)",
        "Enfermeras vocacionales con licencia (LVN/LPN)"
      ),
      desc: es(
        "Hands-on clinical care under RN supervision",
        "Atención clínica directa bajo la supervisión de una RN"
      ),
    },
    {
      role: "Physical Therapists",
      desc: es(
        "Mobility, strength & functional recovery in the home",
        "Movilidad, fuerza y recuperación funcional en el hogar"
      ),
    },
    {
      role: "Occupational Therapists",
      desc: "Daily living skills & adaptive strategies",
    },
    {
      role: "Speech-Language Pathologists",
      desc: es(
        "Communication, swallowing & cognitive support",
        "Apoyo en comunicación, deglución y cognición"
      ),
    },
    {
      role: "Medical Social Workers",
      desc: es(
        "Psychosocial support & resource coordination",
        "Apoyo psicosocial y coordinación de recursos"
      ),
    },
    {
      role: es("Home Health Aides / CNAs", "Asistentes de salud en el hogar / CNA"),
      desc: es(
        "Personal care, companionship & daily assistance",
        "Cuidado personal, compañía y asistencia diaria"
      ),
    },
    {
      role: es("Intake & Office Support", "Admisión y apoyo de oficina"),
      desc: "Client onboarding & referral management",
    },
    {
      role: "Administrative Roles",
      desc: es(
        "Operations, scheduling & team coordination",
        "Operaciones, programación y coordinación del equipo"
      ),
    },
  ];

  const whyItems = [
    {
      title: "Compassion & Dignity",
      desc: es(
        "Every interaction is grounded in respect for the client and family.",
        "Cada interacción se basa en el respeto por el cliente y su familia."
      ),
    },
    {
      title: es("Clinical Accountability", "Responsabilidad clínica"),
      desc: es(
        "Nurse-led standards and professional growth opportunities.",
        "Estándares dirigidos por enfermería y oportunidades de crecimiento profesional."
      ),
    },
    {
      title: es("Reliable Support", "Apoyo confiable"),
      desc: es(
        "We support clients, families, caregivers—and our team members.",
        "Apoyamos a los clientes, las familias, los cuidadores y a los miembros de nuestro equipo."
      ),
    },
    {
      title: es("Nurse-Founded Culture", "Cultura fundada por una enfermera"),
      desc: "Led by Angela Ananti, BSN, RN. Serving DFW families since 2010.",
    },
  ];

  const applyHref = "/careers/cna-home-health-aide-application";
  const phoneHref = `tel:${siteConfig.contact.phoneTel}`;

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={`${t.titleMain} ${t.titleHighlight}`}
        lead={t.description}
        image="/images/services/ot_o.jpg"
        cardText={<b>{t.announcement}</b>}
        cardMore={
          <dl className="facts">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.sub}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <div className="acts">
          <Button href={applyHref} kind="sun">
            {t.joinCnaNet}
          </Button>
          <CallButton href={phoneHref}>
            {t.callText} {siteConfig.contact.phone}
          </CallButton>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{t.openRolesTitle}</h2>
          <p className="lead">{t.openRolesDesc}</p>
          <ul className="tiles tiles-3 mt-8">
            {roles.map((r) => (
              <li key={r.role}>
                <h3>{r.role}</h3>
                <p>{r.desc}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[50rem]">{t.qualifiedNotice}</p>
          <div className="acts">
            <CallButton href="tel:+19723251598,3" kind="blue">
              {t.inquireApply}
            </CallButton>
            <Button href={applyHref} kind="line">
              {t.viewCnaNet}
            </Button>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split-wide">
          <Photo src="/images/services/ot_g.jpg" />
          <div>
            <h2>{t.whyTitle}</h2>
            <p className="lead">{t.whyDesc}</p>
            <Points columns={1} items={whyItems} />
            <p className="mt-8">{t.whySubFooter}</p>
          </div>
        </div>
      </section>

      <section className="sec sec-pale">
        <div className="wrap split split-form">
          <div>
            <h2>{t.talentTitle}</h2>
            <p className="lead">{t.talentDesc}</p>
          </div>
          <div>
            <Checks items={t.talentList} />
            <div className="acts">
              <Button href={applyHref}>{t.applyTalentBtn}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.offerTitle}</h2>
          <p className="lead">{t.offerDesc}</p>
          <div className="cols-3">
            <div className="panel">
              <Disc icon={Briefcase} />
              <h3 className="mt-4">{t.compTitle}</h3>
              <p>{t.compDesc}</p>
            </div>
            <div className="panel">
              <Disc icon={Clock} />
              <h3 className="mt-4">{t.schedTitle}</h3>
              <p>{t.schedDesc}</p>
            </div>
            <div className="panel">
              <Disc icon={Phone} />
              <h3 className="mt-4">{t.questionsTitle}</h3>
              <p>{t.questionsDesc}</p>
              <p>
                <a href={phoneHref}>
                  <b className="text-inherit">{t.inquireOpenings}</b>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Band title={t.portalTitle} text={t.portalDesc}>
        <Button href="/employee-resources">{t.portalBtn}</Button>
      </Band>

      <section className="sec">
        <div className="wrap-text stack">
          <h2 className="text-[1.875rem]">{t.eeoTitle}</h2>
          <p>{t.eeoText1}</p>
          <p>
            {t.eeoText2}{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or{" "}
            <a href={phoneHref}>{siteConfig.contact.phone}</a>.
          </p>
        </div>
      </section>

      <CmsCustomSections pageSlug="careers" />
    </div>
  );
}
