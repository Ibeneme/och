import ReferralsPage from "@/src/components/referrals/Referrals";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("referrals");

const page = () => {
  return (
    <div>
      <ReferralsPage />
    </div>
  );
};

export default withPageSchema("referrals", page);
