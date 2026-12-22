import CityPage from "@/src/components/service-area/CityPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cityPlano");

function Page() {
  return <CityPage slug="plano" />;
}

export default withPageSchema("cityPlano", Page);
