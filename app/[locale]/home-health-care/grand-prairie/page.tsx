import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityGrandPrairie");

function Page() {
  return <CityPage slug="grand-prairie" />;
}

export default withPageSchema("cityGrandPrairie", Page);
