import ResourcesPage from "@/src/components/resources/ResourcesPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("resources");

const page = () => {
  return (
    <div>
      <ResourcesPage />
    </div>
  );
};

export default withPageSchema("resources", page);
