import JourneyPhilosophySection from "@/src/components/about/leadership/JourneyPhilosophySection";
import LeadershipHero from "@/src/components/about/leadership/LeadershipHero";
import { pageMetadata, toLocale } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("leadership");

const page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = toLocale((await params).locale);
  return (
    <>
      <LeadershipHero
        legacy={
          locale === "es"
            ? "JACOP Healthcare Services, Inc., al servicio de nuestros clientes desde 2010, ahora opera como One Community Home Health."
            : "JACOP Healthcare Services, Inc., serving clients since 2010, is now doing business as One Community Home Health."
        }
      />
      <JourneyPhilosophySection />
    </>
  );
};

export default withPageSchema("leadership", page);
