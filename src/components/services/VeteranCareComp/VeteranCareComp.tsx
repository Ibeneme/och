"use client";

import {
  Activity,
  ClipboardList,
  FileText,
  Flag,
  HeartPulse,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "@/src/components/LocaleLink";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/veteran-care.json";

export default function VeteranCareComp() {
  return (
    <ServicePage
      slug="services/veteran-care"
      content={content}
      photo="/images/home_b.jpg"
      overviewPhoto="/images/home_a.jpg"
      icons={[Users, ClipboardList, Activity, FileText, HeartPulse, ShieldCheck, Flag]}
      heroExtra={(t) => (
        <p className="mt-5">
          <Link href="/services/veteran-care/aid-and-attendance">
            <b className="text-inherit">{t.aidAndAttendancePrompt}</b>
          </Link>
        </p>
      )}
    />
  );
}
