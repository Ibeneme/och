"use client";

import {
  Activity,
  BookOpen,
  FileText,
  HeartPulse,
  Pill,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { Steps } from "@/src/components/ui";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/skilled-nursing.json";

export default function SkilledNursingComponent() {
  return (
    <ServicePage
      slug="services/skilled-nursing"
      content={content}
      photo="/images/home_e.jpg"
      overviewPhoto="/images/services/ot_m.jpg"
      icons={[
        Stethoscope,
        Pill,
        Activity,
        FileText,
        HeartPulse,
        BookOpen,
        Users,
        ShieldCheck,
      ]}
      beforeServices={(t) => (
        <section className="sec">
          <div className="wrap">
            <h2>{t.pathwayTitle}</h2>
            <p className="lead">{t.pathwaySub}</p>
            <Steps items={t.pathwaySteps} columns={3} />
          </div>
        </section>
      )}
    />
  );
}
