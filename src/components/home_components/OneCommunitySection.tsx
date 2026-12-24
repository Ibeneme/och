"use client";

import { ClipboardList, House, MessageCircle, Stethoscope } from "lucide-react";
import { Photo, Points } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import AboutTrustSection from "./AboutTrustSection";

const defaultWhy = {
  en: {
    headingMain: "Why Families Choose",
    headingHighlight: "One Community",
    description:
      "Care that feels like home. Talk with our team about your needs, coverage, and next steps.",
    card1Title: "Decades of Nursing Experience",
    card1Desc:
      "Founder-led clinical leadership. Serving DFW families since 2010.",
    card2Title: "A Proven Care Legacy",
    card2Desc:
      "A care legacy serving clients since 2010, now presented under JACOP Healthcare Services, Inc., doing business as One Community Home Health.",
    card3Title: "Individualized Coordination",
    card3Desc:
      "Individualized care closely coordinated with physicians, families, and caregivers.",
    card4Title: "Responsive Communication",
    card4Desc:
      "Responsive communication and dedicated client/caregiver education every step of the way.",
  },
  es: {
    headingMain: "Por Qué las Familias Eligen",
    headingHighlight: "One Community",
    description:
      "Cuidado que se siente como en casa. Hable con nuestro equipo sobre sus necesidades, cobertura y próximos pasos.",
    card1Title: "Décadas de Experiencia en Enfermería",
    card1Desc:
      "Liderazgo clínico dirigido por el fundador. Atendiendo a familias de DFW desde 2010.",
    card2Title: "Un Legado de Cuidado Comprobado",
    card2Desc:
      "Un legado de atención que atiende a clientes desde 2010, ahora presentado bajo JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health.",
    card3Title: "Coordinación Individualizada",
    card3Desc:
      "Cuidado individualizado estrechamente coordinado con médicos, familias y cuidadores.",
    card4Title: "Comunicación Receptiva",
    card4Desc:
      "Comunicación receptiva y educación dedicada para clientes y cuidadores en cada paso del camino.",
  },
};

export default function OneCommunitySection() {
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "why-choose-us",
    defaultWhy
  );

  if (!visible) return null;

  return (
    <section data-cms-section={sectionKey} id="why" className="sec sec-sky">
      <div className="wrap split split-wide">
        <Photo
          src="/images/family.jpg"
          className="photo aspect-4/3 object-[62%_50%] lg:sticky lg:top-40 lg:aspect-4/5"
        />
        <div>
          <h2>
            {t.headingMain} {t.headingHighlight}
          </h2>
          <p className="lead">{t.description}</p>
          <Points
            columns={1}
            items={[
              { icon: Stethoscope, title: t.card1Title, desc: t.card1Desc },
              { icon: House, title: t.card2Title, desc: t.card2Desc },
              { icon: ClipboardList, title: t.card3Title, desc: t.card3Desc },
              { icon: MessageCircle, title: t.card4Title, desc: t.card4Desc },
            ]}
          />
          <AboutTrustSection />
        </div>
      </div>
    </section>
  );
}
