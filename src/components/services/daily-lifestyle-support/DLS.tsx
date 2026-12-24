"use client";

import { ClipboardList, Clock, Heart, House, Sparkles, Utensils } from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/daily-lifestyle.json";

export default function DailyLifestyleSupportComp() {
  return (
    <ServicePage
      slug="services/daily-lifestyle-support"
      content={content}
      photo="/images/services/ot_k.jpg"
      overviewPhoto="/images/services/ot_l.jpg"
      icons={[Utensils, House, ClipboardList, Sparkles, Clock, Heart]}
    />
  );
}
