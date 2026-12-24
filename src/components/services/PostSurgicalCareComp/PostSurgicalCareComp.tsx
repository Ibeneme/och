"use client";

import {
  Activity,
  BookOpen,
  ClipboardCheck,
  Footprints,
  House,
  Layers,
  Users,
} from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/post-surgical.json";

export default function PostSurgicalCareComp() {
  return (
    <ServicePage
      slug="services/post-surgical-care"
      content={content}
      photo="/images/services/ot_o.jpg"
      overviewPhoto="/images/services/ot_m.jpg"
      icons={[Activity, Layers, ClipboardCheck, Footprints, BookOpen, Users, House]}
    />
  );
}
