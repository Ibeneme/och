import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityFortWorth");

function Page() {
  return <CityPage slug="fort-worth" />;
}

export default withPageSchema("cityFortWorth", Page);
