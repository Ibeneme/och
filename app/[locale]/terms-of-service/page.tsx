import TermsOfServiceContent from "@/src/components/legal/Terms";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("terms");

function TermsOfServicePage() {
  return (
    <>
      <TermsOfServiceContent />
    </>
  );
}

export default withPageSchema("terms", TermsOfServicePage);
