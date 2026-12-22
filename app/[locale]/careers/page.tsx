import CareersPage from "@/src/components/careers/page";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("careers");

const page = () => {
  return (
    <div>
      <CareersPage />
    </div>
  );
};

export default withPageSchema("careers", page);
