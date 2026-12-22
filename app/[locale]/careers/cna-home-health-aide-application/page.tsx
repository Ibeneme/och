import CNATalentNetworkPage from "@/src/components/careers/CNATalentNetworkPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("cnaApplication");

const page = () => {
  return (
    <div>
      <CNATalentNetworkPage />
    </div>
  );
};

export default withPageSchema("cnaApplication", page);
