import EmployeeResourcesPage from "@/src/components/resources/EmployeeResourcesPage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("employeeResources");

const page = () => {
  return (
    <div>
      <EmployeeResourcesPage />
    </div>
  );
};

export default withPageSchema("employeeResources", page);
