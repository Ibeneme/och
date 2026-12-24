import InsurancePaymentOptionsPage from "@/src/components/insurance/InsurancePaymentOptionsPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("insurance");

export default withPageSchema("insurance", InsurancePaymentOptionsPage);
