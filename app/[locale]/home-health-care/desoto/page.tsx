import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityDesoto");

function Page() {
  return <CityPage slug="desoto" />;
}

export default withPageSchema("cityDesoto", Page);
