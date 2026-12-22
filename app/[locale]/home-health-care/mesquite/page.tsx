import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityMesquite");

function Page() {
  return <CityPage slug="mesquite" />;
}

export default withPageSchema("cityMesquite", Page);
