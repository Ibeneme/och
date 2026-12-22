import AidAndAttendancePage from "@/src/components/services/VeteranCareComp/aid-and-attendance/page";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("aidAndAttendance");

const page = () => {
  return (
    <div>
      <AidAndAttendancePage />
    </div>
  );
};

export default withPageSchema("aidAndAttendance", page);
