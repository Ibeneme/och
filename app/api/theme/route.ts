import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  ThemeConfig,
} from "@/src/lib/db/models/ThemeConfig";
import { getThemeConfigFromDb } from "@/src/lib/cms/serverData";
import { mergePalette } from "@/src/lib/cms/themeCss";

const HexString = z
  .string()
  .trim()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Must be a valid hex color (e.g. #07162C).");

const PaletteSchema = z.object({
  bgPrimary: HexString,
  bgSecondary: HexString,
  bgTertiary: HexString,
  textPrimary: HexString,
  textSecondary: HexString,
  accentBg: HexString,
  accentText: HexString,
  brandPrimary: HexString,
  brandText: HexString,
  borderColor: HexString,
});

const PartialPaletteSchema = PaletteSchema.partial();

const PageOverrideSchema = z.object({
  scope: z.string().trim().min(1).max(120),
  label: z.string().trim().min(1).max(120),
  light: PartialPaletteSchema.optional(),
  dark: PartialPaletteSchema.optional(),
});

const UpdateThemeSchema = z.object({
  light: PaletteSchema,
  dark: PaletteSchema,
  pageOverrides: z.array(PageOverrideSchema).default([]),
});

export async function GET() {
  const theme = await getThemeConfigFromDb();
  return NextResponse.json({
    theme,
    defaults: {
      light: DEFAULT_LIGHT_PALETTE,
      dark: DEFAULT_DARK_PALETTE,
    },
  });
}

export async function PUT(request: Request) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json().catch(() => null);
    const parsed = UpdateThemeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid theme palette." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const light = mergePalette(parsed.data.light, DEFAULT_LIGHT_PALETTE);
    const dark = mergePalette(parsed.data.dark, DEFAULT_DARK_PALETTE);

    const updated = await ThemeConfig.findOneAndUpdate(
      { key: "default" },
      {
        $set: {
          light,
          dark,
          pageOverrides: parsed.data.pageOverrides,
          updatedBy: session.email,
        },
      },
      { upsert: true, new: true }
    ).lean();

    revalidatePath("/", "layout");

    return NextResponse.json({
      ok: true,
      theme: {
        light: updated.light,
        dark: updated.dark,
        pageOverrides: updated.pageOverrides || [],
        updatedBy: updated.updatedBy,
        updatedAt: updated.updatedAt,
      },
    });
  } catch (err) {
    console.error("[Theme API] PUT error:", err);
    return NextResponse.json(
      { error: "Failed to save theme colors." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    await connectToDatabase();
    const reset = await ThemeConfig.findOneAndUpdate(
      { key: "default" },
      {
        $set: {
          light: { ...DEFAULT_LIGHT_PALETTE },
          dark: { ...DEFAULT_DARK_PALETTE },
          pageOverrides: [],
          updatedBy: session.email,
        },
      },
      { upsert: true, new: true }
    ).lean();

    revalidatePath("/", "layout");

    return NextResponse.json({
      ok: true,
      theme: {
        light: reset.light,
        dark: reset.dark,
        pageOverrides: [],
        updatedBy: reset.updatedBy,
        updatedAt: reset.updatedAt,
      },
    });
  } catch (err) {
    console.error("[Theme API] Reset error:", err);
    return NextResponse.json(
      { error: "Failed to reset theme defaults." },
      { status: 500 }
    );
  }
}
