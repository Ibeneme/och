import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession, requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { CmsPage } from "@/src/lib/db/models/CmsPage";

const SectionSchema = z.object({
  id: z.string().trim().min(1),
  type: z.string().trim().min(1),
  label: z.string().trim().min(1),
  order: z.number().int().min(0),
  visible: z.boolean().default(true),
  isCustom: z.boolean().optional(),
  data: z.record(z.string(), z.record(z.string(), z.unknown())).default({}),
  styleOverride: z.any().optional(),
});

const UpdatePageSchema = z.object({
  title: z.record(z.string(), z.string()).optional(),
  seo: z
    .record(
      z.string(),
      z.object({
        title: z.string(),
        description: z.string(),
      })
    )
    .optional(),
  status: z.enum(["published", "draft"]).optional(),
  sections: z.array(SectionSchema).optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  await ensureSeeded();
  await connectToDatabase();

  const { slug: parts } = await context.params;
  const slug = parts.join("/");
  const session = await getAdminSession();

  const page = await CmsPage.findOne({ slug }).lean();
  if (!page || (!session && page.status !== "published")) {
    return NextResponse.json({ error: "Page not found." }, { status: 404 });
  }

  return NextResponse.json({
    page: {
      slug: page.slug,
      route: page.route,
      category: page.category,
      title: page.title || {},
      seo: page.seo || {},
      status: page.status,
      sections: (page.sections || [])
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
      ...(session ? { updatedBy: page.updatedBy ?? null } : {}),
      updatedAt: page.updatedAt,
    },
  });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { slug: parts } = await context.params;
    const slug = parts.join("/");

    const body = await request.json().catch(() => null);
    const parsed = UpdatePageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid page update payload." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const page = await CmsPage.findOne({ slug });
    if (!page) {
      return NextResponse.json({ error: "Page not found." }, { status: 404 });
    }

    if (parsed.data.title !== undefined) {
      page.title = parsed.data.title;
      page.markModified("title");
    }
    if (parsed.data.seo !== undefined) {
      page.seo = parsed.data.seo;
      page.markModified("seo");
    }
    if (parsed.data.status !== undefined) {
      page.status = parsed.data.status;
    }
    if (parsed.data.sections !== undefined) {
      page.sections = parsed.data.sections.map((s, idx) => ({
        ...s,
        order: idx,
      }));
      page.markModified("sections");
    }
    page.updatedBy = session.email;
    await page.save();

    revalidatePath("/", "layout");

    return NextResponse.json({
      ok: true,
      page: {
        slug: page.slug,
        route: page.route,
        category: page.category,
        title: page.title,
        seo: page.seo,
        status: page.status,
        sections: page.sections,
        updatedBy: page.updatedBy,
        updatedAt: page.updatedAt,
      },
    });
  } catch (err) {
    console.error("[CMS Page API] PUT error:", err);
    return NextResponse.json(
      { error: "Failed to save page changes." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { slug: parts } = await context.params;
    const slug = parts.join("/");

    await connectToDatabase();
    const page = await CmsPage.findOne({ slug });
    if (!page) {
      return NextResponse.json({ error: "Page not found." }, { status: 404 });
    }
    if (page.category !== "custom") {
      return NextResponse.json(
        {
          error:
            "Built-in pages cannot be deleted (you can hide sections or set status to draft instead).",
        },
        { status: 400 }
      );
    }

    await CmsPage.deleteOne({ _id: page._id });
    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, slug });
  } catch (err) {
    console.error("[CMS Page API] DELETE error:", err);
    return NextResponse.json(
      { error: "Failed to delete page." },
      { status: 500 }
    );
  }
}
