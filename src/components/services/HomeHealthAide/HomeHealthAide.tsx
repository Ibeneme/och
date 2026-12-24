"use client";

import {
  Activity,
  ClipboardList,
  Droplet,
  Footprints,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/home-health-aide.json";

export default function HomeHealthAideComponent() {
  return (
    <ServicePage
      slug="services/home-health-aide"
      content={content}
      photo="/images/services/ot_l.jpg"
      overviewPhoto="/images/services/ot_k.jpg"
      icons={[
        Droplet,
        Sparkles,
        UserCheck,
        ShieldCheck,
        Footprints,
        Activity,
        ClipboardList,
      ]}
    />
  );
}
