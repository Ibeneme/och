"use client";

import {
  Activity,
  BookOpen,
  Brain,
  ClipboardList,
  HeartPulse,
  ShieldAlert,
  ShieldCheck,
  Wind,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/chronic-disease.json";

export default function ChronicDiseaseManagementComp() {
  return (
    <ServicePage
      slug="services/chronic-disease-management"
      content={content}
      photo="/images/services/ot_d.jpg"
      overviewPhoto="/images/services/ot_o.jpg"
      icons={[
        Activity,
        HeartPulse,
        ShieldAlert,
        Wind,
        Brain,
        Brain,
        BookOpen,
        ClipboardList,
        ShieldCheck,
      ]}
    />
  );
}
