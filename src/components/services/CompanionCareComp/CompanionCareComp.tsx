"use client";

import {
  Clock,
  Coffee,
  Heart,
  House,
  Shield,
  ShieldCheck,
  Smile,
  Users,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/companion-care.json";

export default function CompanionCareComp() {
  return (
    <ServicePage
      slug="services/companion-care"
      content={content}
      photo="/images/family.jpg"
      overviewPhoto="/images/hero.jpg"
      icons={[Heart, Users, Shield, Clock, House, ShieldCheck, Smile, Coffee]}
    />
  );
}
