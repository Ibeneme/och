"use client";

import { Activity, BookOpen, HeartPulse, ShieldCheck, UserCheck } from "lucide-react";
import Link from "@/src/components/LocaleLink";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/adults-with-disabilities.json";

export default function AdultsWithDisabilitiesComp() {
  return (
    <ServicePage
      slug="services/adults-with-disabilities"
      content={content}
      photo="/images/home_c.jpg"
      overviewPhoto="/images/family.jpg"
      icons={[Activity, UserCheck, HeartPulse, ShieldCheck, BookOpen, Activity]}
      afterHero={(t) => (
        <section className="sec">
          <div className="wrap">
            <div className="panel panel-gold">
              <h2>{t.pasTitle}</h2>
              <p className="max-w-[50rem]">{t.pasDesc}</p>
              <p>
                <Link href="/services/personal-attendant-services">
                  <b className="text-inherit">{t.pasLink.replace(/\s*→$/, "")}</b>
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}
      afterServices={(t) => (
        <div className="panel mt-12">
          <h3>{t.bannerTitle}</h3>
          <p>{t.bannerDesc}</p>
        </div>
      )}
    />
  );
}
