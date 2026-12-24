"use client";

import { Award, HeartHandshake, MapPinned, ShieldCheck, UserCheck, Users } from "lucide-react";
import { Disc, Points } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import content from "@/src/locales/about-us/values.json";

const VALUE_ICONS = [Award, UserCheck, ShieldCheck, Users, MapPinned];

export default function CoreValuesSection() {
  const { data: t, sectionKey } = useCmsSection("about-us", "values", content);

  return (
    <section data-cms-section={sectionKey} id="values" className="sec sec-pale">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p className="lead">{t.subtitle}</p>
        <div className="panel panel-line mt-10 flex flex-wrap items-center gap-6">
          <Disc icon={HeartHandshake} />
          <div className="min-w-[min(16rem,100%)] flex-1">
            <h3 className="text-[1.875rem]">{t.featuredTitle}</h3>
            <p>{t.featuredDesc}</p>
          </div>
        </div>
        <Points
          columns={3}
          items={t.valuesList.map((v, i) => ({
            icon: VALUE_ICONS[i % VALUE_ICONS.length],
            title: v.title,
            desc: v.description,
          }))}
        />
      </div>
    </section>
  );
}
