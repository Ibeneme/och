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
import { hashPassword } from "@/src/lib/auth/password";

declare global {
  // eslint-disable-next-line no-var
  var __ochSeedPromise: Promise<void> | null | undefined;
  // eslint-disable-next-line no-var
  var __ochSeeded: boolean | undefined;
}

const DEFAULT_CO_OWNERS = [
  {
    email: "admin@boringthinkers.com",
    aliases: ["admin@borignthinkers.com"],
    name: "Boring Thinkers Owner",
  },
  {
    email: "jacophcs@gmail.com",
    aliases: [],
    name: "JACOP Owner",
  },
];

export async function runDatabaseSeed(options?: { forceResetPages?: boolean }) {
  await connectToDatabase();

  // 1. Seed ONLY the two default co-owners when the admins collection is empty
  // (So if one owner later removes the other, auto-seed will never re-add them!)
  const adminCount = await AdminUser.countDocuments();
  if (adminCount === 0) {
    const initialPassword =
      process.env.SEED_ADMIN_PASSWORD || "OneCommunity#2026!";

    for (const owner of DEFAULT_CO_OWNERS) {
      const { hash, salt } = hashPassword(initialPassword);
      await AdminUser.create({
        email: owner.email,
        aliases: owner.aliases,
        name: owner.name,
        role: "super_admin",
        status: "active",
        passwordHash: hash,
        passwordSalt: salt,
      });
    }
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

  // 3. Seed Default Languages (en, es)
  const existingLangs = await Language.find({}).select("code").lean();
  const existingCodes = new Set(existingLangs.map((l) => l.code));
  const missingLangs = DEFAULT_LANGUAGES.filter(
    (l) => !existingCodes.has(l.code)
  );
  if (missingLangs.length > 0) {
    await Language.insertMany(missingLangs, { ordered: false }).catch(() => {});
  }

  // 4. Seed All CMS Pages (idempotent)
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
