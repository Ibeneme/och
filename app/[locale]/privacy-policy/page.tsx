import PrivacyPolicyContent from "@/src/components/legal/Privacy";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("privacy");

function PrivacyPolicyPage() {
  return (
    <div>
      <PrivacyPolicyContent />
    </div>
  );
}

export default withPageSchema("privacy", PrivacyPolicyPage);
