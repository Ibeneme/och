import { connectToDatabase } from "./mongoose";
import { AdminUser } from "./models/AdminUser";
import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  ThemeConfig,
} from "./models/ThemeConfig";
import { Language } from "./models/Language";
import { CmsPage } from "./models/CmsPage";
import { buildSeedPages, DEFAULT_LANGUAGES } from "@/src/lib/cms/seedData";

declare global {
  // eslint-disable-next-line no-var
  var __ochSeedPromise: Promise<void> | null | undefined;
  // eslint-disable-next-line no-var
  var __ochSeeded: boolean | undefined;
}

export async function runDatabaseSeed(options?: { forceResetPages?: boolean }) {
  await connectToDatabase();

  // 1. Seed Default Super Admin (admin@boringthinkers.com, active immediately)
  // Also registers the common typo alias admin@borignthinkers.com so either works seamlessly
  const seedEmail = (
    process.env.SEED_ADMIN_EMAIL || "admin@boringthinkers.com"
  )
    .trim()
    .toLowerCase();
  const seedName = process.env.SEED_ADMIN_NAME || "Super Admin";
  const defaultAliases =
    seedEmail === "admin@boringthinkers.com"
      ? ["admin@borignthinkers.com"]
      : [];

  const existingAdmin = await AdminUser.findOne({ email: seedEmail });
  if (!existingAdmin) {
    await AdminUser.create({
      email: seedEmail,
      aliases: defaultAliases,
      name: seedName,
      role: "super_admin",
      status: "active",
    });
  } else {
    // Ensure the seeded super admin stays active and has its alias
    let dirty = false;
    if (existingAdmin.status === "revoked") {
      existingAdmin.status = "active";
      dirty = true;
    }
    if (existingAdmin.role !== "super_admin") {
      existingAdmin.role = "super_admin";
      dirty = true;
    }
    for (const alias of defaultAliases) {
      if (!existingAdmin.aliases?.includes(alias)) {
        existingAdmin.aliases = [...(existingAdmin.aliases || []), alias];
        dirty = true;
      }
    }
    if (dirty) await existingAdmin.save();
  }

  // 2. Seed Default Theme Config (Light & Dark Palettes)
  const existingTheme = await ThemeConfig.findOne({ key: "default" }).lean();
  if (!existingTheme) {
    await ThemeConfig.create({
      key: "default",
      light: { ...DEFAULT_LIGHT_PALETTE },
      dark: { ...DEFAULT_DARK_PALETTE },
      pageOverrides: [],
    });
  }

  // 3. Seed Default Languages (en, es, fr enabled; de, zh, it, pt available)
  const existingLangs = await Language.find({}).select("code").lean();
  const existingCodes = new Set(existingLangs.map((l) => l.code));
  const missingLangs = DEFAULT_LANGUAGES.filter(
    (l) => !existingCodes.has(l.code)
  );
  if (missingLangs.length > 0) {
    await Language.insertMany(missingLangs, { ordered: false }).catch(() => {});
  }

  // 4. Seed All CMS Pages (idempotent — only inserts missing slugs unless forceResetPages)
  const blueprints = buildSeedPages();
  if (options?.forceResetPages) {
    for (const bp of blueprints) {
      await CmsPage.findOneAndUpdate(
        { slug: bp.slug },
        { $set: bp },
        { upsert: true, new: true }
      );
    }
  } else {
    const existingPages = await CmsPage.find({}).select("slug").lean();
    const existingSlugs = new Set(existingPages.map((p) => p.slug));
    const missingPages = blueprints.filter((bp) => !existingSlugs.has(bp.slug));
    if (missingPages.length > 0) {
      await CmsPage.insertMany(missingPages, { ordered: false }).catch(
        () => {}
      );
    }

    // Ensure global-site includes the editable `forms` section on existing installs
    const globalSiteBp = blueprints.find((b) => b.slug === "global-site");
    const formsSec = globalSiteBp?.sections.find((s) => s.id === "forms");
    if (formsSec) {
      const globalSiteDoc = await CmsPage.findOne({ slug: "global-site" });
      if (
        globalSiteDoc &&
        !globalSiteDoc.sections.some((s) => s.id === "forms")
      ) {
        globalSiteDoc.sections.push(formsSec);
        globalSiteDoc.markModified("sections");
        await globalSiteDoc.save();
      }
    }
  }
}

export async function ensureSeeded(): Promise<void> {
  if (global.__ochSeeded) return;
  if (!global.__ochSeedPromise) {
    global.__ochSeedPromise = runDatabaseSeed()
      .then(() => {
        global.__ochSeeded = true;
      })
      .catch((err) => {
        global.__ochSeedPromise = null;
        throw err;
      });
  }
  await global.__ochSeedPromise;
}
