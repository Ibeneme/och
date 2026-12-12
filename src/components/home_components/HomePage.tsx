"use client";

import HeroSection from "@/src/components/home_components/HeroSection";
import InsuranceTickerSection from "@/src/components/home_components/InsuranceTickerSection";
import AboutTrustSection from "@/src/components/home_components/AboutTrustSection";
import ServicesLandingPage from "@/src/components/home_components/ServicesLandingPage";
import CoreServicesPage from "@/src/components/home_components/CoreSection";
import Scrollers from "@/src/components/home_components/Scrollers";
import OneCommunitySection from "@/src/components/home_components/OneCommunitySection";
import OneCommunityContact from "@/src/components/home_components/OneCommunityContact";
import { useCms } from "@/src/context/CmsContext";
import { DynamicSectionBlock } from "@/src/components/cms/DynamicSectionRenderer";

const DEFAULT_ORDER = [
  "hero",
  "insurance-ticker",
  "about-trust",
  "care-pathways",
  "core-services",
  "coverage-options",
  "why-choose-us",
  "contact-intake",
];

const BUILT_IN_COMPONENTS: Record<string, React.ComponentType> = {
  hero: HeroSection,
  "insurance-ticker": InsuranceTickerSection,
  "about-trust": AboutTrustSection,
  "care-pathways": ServicesLandingPage,
  "core-services": CoreServicesPage,
  "coverage-options": Scrollers,
  "why-choose-us": OneCommunitySection,
  "contact-intake": OneCommunityContact,
};

export default function HomePage() {
  const { getPage } = useCms();
  const homePage = getPage("home");
  const sections = homePage?.sections;

  if (!sections || sections.length === 0) {
    return (
      <div data-cms-page="home" className="w-full overflow-x-hidden">
        {DEFAULT_ORDER.map((id) => {
          const Comp = BUILT_IN_COMPONENTS[id];
          return Comp ? <Comp key={id} /> : null;
        })}
      </div>
    );
  }

  return (
    <div data-cms-page="home" className="w-full overflow-x-hidden">
      {sections
        .filter((sec) => sec.visible !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((sec) => {
          if (sec.isCustom || !BUILT_IN_COMPONENTS[sec.id]) {
            return (
              <DynamicSectionBlock key={sec.id} pageSlug="home" section={sec} />
            );
          }
          const Comp = BUILT_IN_COMPONENTS[sec.id];
          return <Comp key={sec.id} />;
        })}
    </div>
  );
}
