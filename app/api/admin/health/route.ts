import { NextResponse } from "next/server";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { CmsPage } from "@/src/lib/db/models/CmsPage";
import { Language } from "@/src/lib/db/models/Language";
import { ThemeConfig } from "@/src/lib/db/models/ThemeConfig";
import { verifyZohoTransporter } from "@/src/lib/mail/zoho";

export async function GET() {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    await connectToDatabase();
    const [adminsCount, pagesCount, publishedPagesCount, languagesCount, enabledLanguagesCount, themeDoc, smtp] =
      await Promise.all([
        AdminUser.countDocuments({ status: { $ne: "revoked" } }),
        CmsPage.countDocuments(),
        CmsPage.countDocuments({ status: "published" }),
        Language.countDocuments(),
        Language.countDocuments({ enabled: true }),
        ThemeConfig.findOne({ key: "default" }).select("updatedAt updatedBy").lean(),
        verifyZohoTransporter(),
      ]);

    return NextResponse.json({
      ok: true,
      database: { connected: true },
      smtp,
      stats: {
        admins: adminsCount,
        pages: pagesCount,
        publishedPages: publishedPagesCount,
        languages: languagesCount,
        enabledLanguages: enabledLanguagesCount,
        themeUpdatedAt: themeDoc?.updatedAt ?? null,
        themeUpdatedBy: themeDoc?.updatedBy ?? null,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Health check failed",
      },
      { status: 500 }
    );
  }
}
