"use client";

import { Building2, Lock, Stethoscope } from "lucide-react";
import { Button, CallButton, Disc, PageHero, Points } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";

const copy = {
  en: {
    rolesTitle: "Who is accountable for your care",
    rolesIntro:
      "Home health care works when someone clinical and someone administrative both know your name. Here is who to ask for.",
    roles: [
      {
        title: "Founder & Administrator",
        name: "Angela Ananti, BSN, RN",
        body: "Leads the agency, its operations, and its relationships with referral partners, health plans, and families across North Texas.",
      },
      {
        title: "Director of Nursing",
        name: "Angela Ananti, BSN, RN",
        body: "A registered nurse leads clinical care, so the plan of care, the visits, and the people delivering them are overseen by someone who has done the work.",
      },
      {
        title: "Privacy Officer",
        name: "Blessing Obieze, Attorney at Law",
        body: "Handles questions about your health information and your privacy rights, including requests for copies of your records.",
      },
    ],
    approachTitle: "Three commitments we hold ourselves to",
    approach: [
      {
        title: "Nurse-led, start to finish",
        body: "Clinical decisions are made by clinicians. Leadership stays close to the care so problems are caught early.",
      },
      {
        title: "Reachable and accountable",
        body: "Families and referral partners can reach a real person. When something needs fixing, we say so and fix it.",
      },
      {
        title: "One plan for everyone",
        body: "Nurses, therapists, aides, and family caregivers work from the same plan, built around the client's actual day.",
      },
    ],
  },
  es: {
    rolesTitle: "Quién es responsable de su atención",
    rolesIntro:
      "La atención médica en el hogar funciona cuando una persona clínica y una administrativa conocen su nombre. Esto es a quién puede pedir.",
    roles: [
      {
        title: "Fundadora y Administradora",
        name: "Angela Ananti, BSN, RN",
        body: "Dirige la agencia, sus operaciones y sus relaciones con socios de referencia, planes de salud y familias en el norte de Texas.",
      },
      {
        title: "Directora de Enfermería",
        name: "Angela Ananti, BSN, RN",
        body: "Una enfermera registrada dirige la atención clínica, de modo que el plan de cuidado, las visitas y quienes las realizan están supervisados por alguien que ha hecho el trabajo.",
      },
      {
        title: "Oficial de Privacidad",
        name: "Blessing Obieze, Attorney at Law",
        body: "Atiende las preguntas sobre su información de salud y sus derechos de privacidad, incluidas las solicitudes de copias de sus expedientes.",
      },
    ],
    approachTitle: "Tres compromisos que cumplimos",
    approach: [
      {
        title: "Dirigidos por enfermería, de principio a fin",
        body: "Las decisiones clínicas las toman clínicos. El liderazgo se mantiene cerca de la atención para detectar los problemas a tiempo.",
      },
      {
        title: "Accesibles y responsables",
        body: "Las familias y los socios de referencia pueden hablar con una persona real. Cuando algo debe corregirse, lo decimos y lo corregimos.",
      },
      {
        title: "Un solo plan para todos",
        body: "Enfermeras, terapeutas, asistentes y familiares cuidadores trabajan con el mismo plan, basado en el día real del cliente.",
      },
    ],
  },
};

const ROLE_ICONS = [Building2, Stethoscope, Lock];

export default function LeadershipHero({ legacy }: { legacy: string }) {
  const { language } = useLanguage();
  const lang = language === "es" ? "es" : "en";
  const c = copy[lang];
  // Spanish for the lines listed in the edits (item 65).
  const es = (en: string, spanish: string) => (lang === "es" ? spanish : en);

  return (
    <div data-cms-section="about-us/leadership.leadership">
      <PageHero title={es("Founder & Clinical Leadership", "Fundadora y liderazgo clínico")}>
        <h2 className="mt-6 text-[1.875rem]">Angela Ananti, BSN, RN</h2>
        <p>
          <b>
            {es(
              "Founder, Administrator, and Director of Nursing",
              "Fundadora, administradora y directora de enfermería"
            )}
          </b>
        </p>
        <p className="lead">
          {es(
            "Angela Ananti, BSN, RN, has practiced nursing since 2003. She brings high standards for clinical accountability and client dignity to families across the Dallas–Fort Worth Metroplex.",
            "Angela Ananti, BSN, RN, ejerce la enfermería desde 2003. Aporta altos estándares de responsabilidad clínica y respeto por la dignidad del cliente a las familias de todo el Metroplex de Dallas–Fort Worth."
          )}
        </p>
        <div className="acts">
          <CallButton href="tel:9723251598" kind="blue">
            {es("Call Our Team:", "Llame a nuestro equipo:")} (972) 325-1598
          </CallButton>
          <Button href="/referrals" kind="line">
            {es("Refer a Patient", "Referir a un paciente")}
          </Button>
        </div>
        <p className="small mt-6 max-w-[42rem]">{legacy}</p>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{c.rolesTitle}</h2>
          <p className="lead">{c.rolesIntro}</p>
          <div className="cols-3">
            {c.roles.map((r, i) => (
              <div key={r.title} className="panel panel-gold">
                <Disc icon={ROLE_ICONS[i % ROLE_ICONS.length]} />
                <p>
                  <b>{r.title}</b>
                </p>
                <h3 className="mt-1">{r.name}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{c.approachTitle}</h2>
          <Points columns={3} items={c.approach.map((a) => ({ title: a.title, desc: a.body }))} />
        </div>
      </section>
    </div>
  );
}
