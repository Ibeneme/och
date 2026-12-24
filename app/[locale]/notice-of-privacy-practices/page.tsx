import NoticeOfPrivacyPracticesContent from "@/src/components/legal/NoticeOfPrivacyPractices";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("noticeOfPrivacyPractices");

export default withPageSchema("noticeOfPrivacyPractices", NoticeOfPrivacyPracticesContent);
