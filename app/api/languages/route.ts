import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { Language } from "@/src/lib/db/models/Language";
import { getLanguagesFromDb } from "@/src/lib/cms/serverData";

const CreateLanguageSchema = z.object({
  code: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z]{2}(-[a-z]{2})?$/, "Language code must be ISO format like 'fr', 'ar', or 'pt-br'."),
  name: z.string().trim().min(1).max(60),
  short: z.string().trim().min(1).max(10),
  flag: z.string().trim().max(12).default("🌐"),
  htmlLang: z.string().trim().min(2).max(16).optional(),
  og: z.string().trim().max(16).optional(),
  rtl: z.boolean().default(false),
  enabled: z.boolean().default(true),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("all") === "true";
  const languages = await getLanguagesFromDb(!includeAll);
  return NextResponse.json({ languages });
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json().catch(() => null);
    const parsed = CreateLanguageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid language data." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const existing = await Language.findOne({ code: parsed.data.code }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `Language code "${parsed.data.code}" already exists.` },
        { status: 409 }
      );
    }

    const count = await Language.countDocuments();
    const created = await Language.create({
      code: parsed.data.code,
      name: parsed.data.name,
      short: parsed.data.short.toUpperCase(),
      flag: parsed.data.flag || "🌐",
      htmlLang: parsed.data.htmlLang || parsed.data.code,
      og: parsed.data.og || `${parsed.data.code}_${parsed.data.code.toUpperCase()}`,
      rtl: parsed.data.rtl,
      enabled: parsed.data.enabled,
      isDefault: false,
      sortOrder: count + 1,
    });

    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, language: created }, { status: 201 });
  } catch (err) {
    console.error("[Languages API] POST error:", err);
    return NextResponse.json(
      { error: "Failed to add language." },
      { status: 500 }
    );
  }
}
