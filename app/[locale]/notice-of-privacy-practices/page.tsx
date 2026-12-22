import NoticeOfPrivacyPracticesContent from "@/src/components/legal/NoticeOfPrivacyPractices";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("noticeOfPrivacyPractices");

function NoticeOfPrivacyPracticesPrintRoute() {
  return (
    <div className="bg-white">
      {/* Renders the full NPP content cleanly styled for physical or PDF output */}
      <NoticeOfPrivacyPracticesContent />
    </div>
  );
}

export default withPageSchema("noticeOfPrivacyPractices", NoticeOfPrivacyPracticesPrintRoute);
