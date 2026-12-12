import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { Language } from "@/src/lib/db/models/Language";

const UpdateLanguageSchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  short: z.string().trim().min(1).max(10).optional(),
  flag: z.string().trim().max(12).optional(),
  htmlLang: z.string().trim().min(2).max(16).optional(),
  rtl: z.boolean().optional(),
  enabled: z.boolean().optional(),
  sortOrder: z.number().int().min(0).max(999).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { code } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = UpdateLanguageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid language update." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const lang = await Language.findOne({ code: code.toLowerCase() });
    if (!lang) {
      return NextResponse.json({ error: "Language not found." }, { status: 404 });
    }

    if (lang.isDefault && parsed.data.enabled === false) {
      return NextResponse.json(
        { error: "Cannot disable the default fallback language (English)." },
        { status: 400 }
      );
    }

    Object.assign(lang, parsed.data);
    await lang.save();

    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, language: lang });
  } catch (err) {
    console.error("[Languages API] PATCH error:", err);
    return NextResponse.json(
      { error: "Failed to update language." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const { code } = await context.params;
    await connectToDatabase();

    const lang = await Language.findOne({ code: code.toLowerCase() });
    if (!lang) {
      return NextResponse.json({ error: "Language not found." }, { status: 404 });
    }
    if (lang.isDefault || lang.code === "en") {
      return NextResponse.json(
        { error: "Cannot delete the default English language." },
        { status: 400 }
      );
    }

    await Language.deleteOne({ _id: lang._id });
    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, code: lang.code });
  } catch (err) {
    console.error("[Languages API] DELETE error:", err);
    return NextResponse.json(
      { error: "Failed to delete language." },
      { status: 500 }
    );
  }
}
