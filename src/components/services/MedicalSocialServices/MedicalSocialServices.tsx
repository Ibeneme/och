"use client";

import {
  BadgeDollarSign,
  Compass,
  FileText,
  Globe,
  HeartHandshake,
  Users,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/medical-social-services.json";

export default function MedicalSocialServicesComponent() {
  return (
    <ServicePage
      slug="services/medical-social-services"
      content={content}
      photo="/images/services/ot_b.jpg"
      overviewPhoto="/images/services/ot_c.jpg"
      icons={[Users, Globe, FileText, HeartHandshake, BadgeDollarSign, Compass]}
    />
  );
}
