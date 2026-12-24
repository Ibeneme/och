"use client";

import { Hand, ShieldCheck, Sparkles, UserCheck, Wrench, Zap } from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/occupational-therapy.json";

export default function OccupationalTherapyComponent() {
  return (
    <ServicePage
      slug="services/occupational-therapy"
      content={content}
      photo="/images/services/ot.jpg"
      overviewPhoto="/images/services/ot_a.jpg"
      icons={[UserCheck, Sparkles, Zap, ShieldCheck, Wrench, Hand]}
    />
  );
}
