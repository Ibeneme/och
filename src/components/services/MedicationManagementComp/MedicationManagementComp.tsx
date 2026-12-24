"use client";

import {
  Activity,
  BookOpen,
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/medication-management.json";

export default function MedicationManagementComp() {
  return (
    <ServicePage
      slug="services/medication-management"
      content={content}
      photo="/images/services/ot_p.jpg"
      overviewPhoto="/images/services/ot_q.jpg"
      icons={[ClipboardCheck, BookOpen, ShieldCheck, Activity, Users, HeartHandshake]}
    />
  );
}
