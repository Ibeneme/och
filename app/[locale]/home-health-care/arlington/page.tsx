import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityArlington");

function Page() {
  return <CityPage slug="arlington" />;
}

export default withPageSchema("cityArlington", Page);
