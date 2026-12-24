"use client";

import {
  Activity,
  ArrowRightLeft,
  Dumbbell,
  FileText,
  Footprints,
  HeartPulse,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/physical-therapy.json";

export default function PhysicalTherapyComponent() {
  return (
    <ServicePage
      slug="services/physical-therapy"
      content={content}
      photo="/images/services/ot_g.jpg"
      overviewPhoto="/images/services/ot_h.jpg"
      icons={[
        Activity,
        Footprints,
        ShieldAlert,
        ShieldCheck,
        ArrowRightLeft,
        HeartPulse,
        Dumbbell,
        FileText,
      ]}
    />
  );
}
