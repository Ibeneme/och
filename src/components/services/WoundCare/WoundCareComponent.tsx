"use client";

import {
  Activity,
  BookOpen,
  FileText,
  HeartPulse,
  Layers,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/wound-care.json";

export default function WoundCareComponent() {
  return (
    <ServicePage
      slug="services/wound-care"
      content={content}
      photo="/images/services/ot_m.jpg"
      overviewPhoto="/images/services/ot_n.jpg"
      icons={[
        FileText,
        Layers,
        ShieldAlert,
        HeartPulse,
        Activity,
        ShieldCheck,
        BookOpen,
      ]}
    />
  );
}
