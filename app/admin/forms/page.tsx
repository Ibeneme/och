import { redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { CmsPage } from "@/src/lib/db/models/CmsPage";
import { DEFAULT_FORM_URLS, type SiteFormUrls } from "@/src/context/CmsContext";
import FormsManagerClient from "@/src/components/admin/FormsManagerClient";

export default async function AdminFormsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  await ensureSeeded();
  await connectToDatabase();

  const globalSite = await CmsPage.findOne({ slug: "global-site" }).lean();
  const formsSection = globalSite?.sections?.find((s) => s.id === "forms");
  const initialForms: SiteFormUrls = {
    ...DEFAULT_FORM_URLS,
    ...((formsSection?.data?.en as Partial<SiteFormUrls>) || {}),
  };

  return (
    <FormsManagerClient
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialForms={initialForms}
      globalSiteSections={globalSite?.sections || []}
      globalSiteTitle={(globalSite?.title as Record<string, string>) || {}}
      globalSiteSeo={
        (globalSite?.seo as Record<string, { title: string; description: string }>) ||
        {}
      }
    />
  );
}
