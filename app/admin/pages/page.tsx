import { redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { CmsPage } from "@/src/lib/db/models/CmsPage";
import PagesListClient from "@/src/components/admin/PagesListClient";

export default async function AdminPagesIndexPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  await ensureSeeded();
  await connectToDatabase();

  const docs = await CmsPage.find({}).sort({ category: 1, slug: 1 }).lean();
  const pages = docs.map((p) => ({
    slug: p.slug,
    route: p.route,
    category: p.category,
    title: (p.title as Record<string, string>) || {},
    status: p.status,
    sectionsCount: p.sections?.length || 0,
    updatedBy: p.updatedBy ?? null,
    updatedAt: p.updatedAt ? new Date(p.updatedAt).toISOString() : null,
  }));

  return (
    <PagesListClient
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialPages={pages}
    />
  );
}
