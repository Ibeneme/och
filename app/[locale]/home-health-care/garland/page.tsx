import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityGarland");

function Page() {
  return <CityPage slug="garland" />;
}

export default withPageSchema("cityGarland", Page);
