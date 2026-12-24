"use client";

import {
  ClipboardList,
  Coffee,
  Heart,
  HeartHandshake,
  House,
  ShieldCheck,
  Smile,
  Sparkles,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/respite-care.json";

export default function RespiteCareComp() {
  return (
    <ServicePage
      slug="services/respite-care"
      content={content}
      photo="/images/paediatric-care.jpg"
      overviewPhoto="/images/services/ot_k.jpg"
      icons={[
        Coffee,
        Smile,
        ClipboardList,
        HeartHandshake,
        ShieldCheck,
        House,
        Heart,
        Sparkles,
      ]}
    />
  );
}
