import ServiceAreaPage from "@/src/components/service-area/ServiceAreaPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("serviceArea");

function Page() {
  return <ServiceAreaPage />;
}

export default withPageSchema("serviceArea", Page);
