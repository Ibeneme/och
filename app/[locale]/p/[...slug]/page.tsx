import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedPagesMapFromDb } from "@/src/lib/cms/serverData";
import { DynamicSectionBlock } from "@/src/components/cms/DynamicSectionRenderer";
import { SITE_NAME } from "@/app/seo";

type Props = {
  params: Promise<{ locale: string; slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const key = slug.join("/");
  const pages = await getPublishedPagesMapFromDb();
  const page = pages[key] || pages[`p/${key}`];
  if (!page) return { title: SITE_NAME };

  const seo = page.seo?.[locale] || page.seo?.en;
  const title = seo?.title || page.title?.[locale] || page.title?.en || SITE_NAME;
  return {
    title,
    description: seo?.description || "",
  };
}

export default async function CustomCmsPage({ params }: Props) {
  const { slug } = await params;
  const key = slug.join("/");
  const pages = await getPublishedPagesMapFromDb();
  const page = pages[key] || pages[`p/${key}`];

  if (!page || page.status !== "published") {
    notFound();
  }

  return (
    <div data-cms-page={page.slug} className="w-full overflow-x-hidden">
      {(page.sections || [])
        .filter((s) => s.visible !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((section) => (
          <DynamicSectionBlock
            key={section.id}
            pageSlug={page.slug}
            section={section}
          />
        ))}
    </div>
  );
}
