import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityCedarHill");

function Page() {
  return <CityPage slug="cedar-hill" />;
}

export default withPageSchema("cityCedarHill", Page);
