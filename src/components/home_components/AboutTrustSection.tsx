"use client";

import { Button } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";

const defaultStory = {
  en: {
    storyDesc:
      "JACOP Healthcare Services, Inc., doing business as One Community Home Health, partners with clients, families, and physicians from our Grand Prairie base to deliver personalized home care that promotes independence, dignity, and peace of mind.",
    readStory: "Read our full story",
    readStoryHref: "/about-us",
  },
  es: {
    storyDesc:
      "JACOP Healthcare Services, Inc., haciendo negocios como One Community Home Health, se asocia con clientes, familias y médicos desde nuestra base en Grand Prairie para brindar atención domiciliaria personalizada que promueve la independencia, la dignidad y la tranquilidad.",
    readStory: "Lea nuestra historia completa",
    readStoryHref: "/about-us",
  },
};

/** "Our story" paragraph and link. Shown at the end of "Why Families Choose One Community". */
export default function AboutTrustSection() {
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "about-trust",
    defaultStory
  );

  if (!visible) return null;

  return (
    <div data-cms-section={sectionKey} className="mt-9">
      <p>{t.storyDesc}</p>
      <div className="acts">
        <Button href={t.readStoryHref} kind="line">
          {t.readStory}
        </Button>
      </div>
    </div>
  );
}
