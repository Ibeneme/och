import RequestCarePage from "@/src/components/request-care/page";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("requestCare");

const page = () => {
    return (
      <div>
        <RequestCarePage />
      </div>
    );
  };

export default withPageSchema("requestCare", page);
