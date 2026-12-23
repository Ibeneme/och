import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession, requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { CmsPage } from "@/src/lib/db/models/CmsPage";

const CreatePageSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/, "Slug may only contain lowercase letters, numbers, hyphens, and slashes."),
  title: z.record(z.string(), z.string()),
  category: z
    .enum(["global", "core", "services", "resources", "locations", "legal", "custom"])
    .default("custom"),
  status: z.enum(["published", "draft"]).default("published"),
  seo: z
    .record(
      z.string(),
      z.object({ title: z.string(), description: z.string() })
    )
    .default({}),
  sections: z.array(z.any()).default([]),
});

export async function GET(request: Request) {
  await ensureSeeded();
  await connectToDatabase();

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const session = await getAdminSession();

  const filter: Record<string, unknown> = {};
  if (!session) {
    filter.status = "published";
  }
  if (category && category !== "all") {
    filter.category = category;
  }

  const pages = await CmsPage.find(filter)
    .sort({ category: 1, slug: 1 })
    .lean();

  return NextResponse.json({
    pages: pages.map((p) => ({
      slug: p.slug,
      route: p.route,
      category: p.category,
      title: p.title || {},
      seo: p.seo || {},
      status: p.status,
      sectionsCount: p.sections?.length || 0,
      sections: (p.sections || [])
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
      ...(session ? { updatedBy: p.updatedBy ?? null } : {}),
      updatedAt: p.updatedAt,
    })),
  });
}

export async function POST(request: Request) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json().catch(() => null);
    const parsed = CreatePageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid page data." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const existing = await CmsPage.findOne({ slug: parsed.data.slug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `A page with slug "${parsed.data.slug}" already exists.` },
        { status: 409 }
      );
    }

    const route = parsed.data.slug.startsWith("p/")
      ? `/${parsed.data.slug}`
      : parsed.data.category === "custom"
      ? `/p/${parsed.data.slug}`
      : `/${parsed.data.slug}`;

    const created = await CmsPage.create({
      slug: parsed.data.slug,
      route,
      category: parsed.data.category,
      title: parsed.data.title,
      seo: parsed.data.seo,
      status: parsed.data.status,
      sections: parsed.data.sections.length
        ? parsed.data.sections
        : [
            {
              id: "hero-1",
              type: "hero",
              label: "Hero Section",
              order: 0,
              visible: true,
              isCustom: true,
              data: {
                en: {
                  badge: "One Community Home Health",
                  title: parsed.data.title.en || "New Page",
                  subtitle: "Edit this page content directly from the Admin CMS.",
                  ctaLabel: "Request Care",
                  ctaHref: "/request-care",
                },
              },
            },
          ],
      updatedBy: session.email,
    });

    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, page: created }, { status: 201 });
  } catch (err) {
    console.error("[CMS Pages API] POST error:", err);
    return NextResponse.json(
      { error: "Failed to create page." },
      { status: 500 }
    );
  }
}
