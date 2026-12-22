import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityDuncanville");

function Page() {
  return <CityPage slug="duncanville" />;
}

export default withPageSchema("cityDuncanville", Page);
