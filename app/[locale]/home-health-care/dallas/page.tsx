import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityDallas");

function Page() {
  return <CityPage slug="dallas" />;
}

export default withPageSchema("cityDallas", Page);
