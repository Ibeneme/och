import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { CmsPage } from "@/src/lib/db/models/CmsPage";
import { getLanguagesFromDb } from "@/src/lib/cms/serverData";
import PageEditorClient from "@/src/components/admin/PageEditorClient";

export default async function AdminPageEditorRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { slug: parts } = await params;
  const slug = parts.join("/");

  await ensureSeeded();
  await connectToDatabase();

  const [doc, languages] = await Promise.all([
    CmsPage.findOne({ slug }).lean(),
    getLanguagesFromDb(false),
  ]);

  if (!doc) notFound();

  const page = {
    slug: doc.slug,
    route: doc.route,
    category: doc.category,
    title: (doc.title as Record<string, string>) || {},
    seo: (doc.seo as Record<string, { title: string; description: string }>) || {},
    status: doc.status,
    sections: (doc.sections || [])
      .slice()
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    updatedBy: doc.updatedBy ?? null,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };

  return (
    <PageEditorClient
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialPage={page}
      languages={languages}
    />
  );
}
