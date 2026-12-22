import WhoWeServePage from "@/src/components/home_components/WhoWeServePage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("whoWeServe");

const page = () => {
  return (
    <div>
      <WhoWeServePage />
    </div>
  );
};

export default withPageSchema("whoWeServe", page);
