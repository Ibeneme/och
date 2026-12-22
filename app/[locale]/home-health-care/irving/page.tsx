import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityIrving");

function Page() {
  return <CityPage slug="irving" />;
}

export default withPageSchema("cityIrving", Page);
