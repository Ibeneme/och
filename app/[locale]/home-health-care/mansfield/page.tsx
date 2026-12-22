import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityMansfield");

function Page() {
  return <CityPage slug="mansfield" />;
}

export default withPageSchema("cityMansfield", Page);
