import EmployeeEVVHelpPage from "@/src/components/resources/Evv";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("evv");

const page = () => {
  return (
    <div>
      <EmployeeEVVHelpPage />
    </div>
  );
};

export default withPageSchema("evv", page);
