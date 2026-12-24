"use client";

import {
  Activity,
  BookOpen,
  Footprints,
  House,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/fall-prevention.json";

export default function FallPreventionComp() {
  return (
    <ServicePage
      slug="services/fall-prevention"
      content={content}
      photo="/images/services/ot_a.jpg"
      overviewPhoto="/images/services/ot_g.jpg"
      icons={[ShieldAlert, Activity, House, ShieldCheck, Footprints, BookOpen]}
    />
  );
}
