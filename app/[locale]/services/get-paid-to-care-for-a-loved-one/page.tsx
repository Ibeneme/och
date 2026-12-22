import GetPaidToCarePage from "@/src/components/services/get-paid-to-care-for-a-loved-one/page";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("getPaidToCare");

const page = () => {
  return (
    <div>
      <GetPaidToCarePage />
    </div>
  );
};

export default withPageSchema("getPaidToCare", page);
