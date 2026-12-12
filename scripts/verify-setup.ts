import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Load .env manually for standalone verification script
const envPath = resolve(process.cwd(), ".env");
try {
  const raw = readFileSync(envPath, "utf8");
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
} catch (err) {
  console.error("Failed to read .env:", err);
  process.exit(1);
}

import mongoose from "mongoose";
import { runDatabaseSeed } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { ThemeConfig } from "@/src/lib/db/models/ThemeConfig";
import { Language } from "@/src/lib/db/models/Language";
import { CmsPage } from "@/src/lib/db/models/CmsPage";
import { verifyZohoTransporter } from "@/src/lib/mail/zoho";

async function main() {
  console.log("=== 1. Verifying MongoDB Connection & Auto-Seed ===");
  await runDatabaseSeed();

  const [adminCount, seedAdmin, themeDoc, langCount, enabledLangs, pageCount] =
    await Promise.all([
      AdminUser.countDocuments(),
      AdminUser.findOne({ email: "admin@boringthinkers.com" }).lean(),
      ThemeConfig.findOne({ key: "default" }).lean(),
      Language.countDocuments(),
      Language.find({ enabled: true }).select("code name").lean(),
      CmsPage.countDocuments(),
    ]);

  console.log("MongoDB connected OK!");
  console.log(`- Admins total: ${adminCount}`);
  console.log(
    `- Seeded Super Admin: ${seedAdmin?.email} (role=${seedAdmin?.role}, status=${seedAdmin?.status}, aliases=${JSON.stringify(seedAdmin?.aliases)})`
  );
  console.log(
    `- Theme Config seeded: ${Boolean(themeDoc)} (light.bgPrimary=${themeDoc?.light?.bgPrimary}, dark.bgPrimary=${themeDoc?.dark?.bgPrimary})`
  );
  console.log(
    `- Languages seeded: ${langCount} total, enabled: ${enabledLangs.map((l) => l.code).join(", ")}`
  );
  console.log(`- CMS Pages seeded: ${pageCount}`);

  console.log("\n=== 2. Verifying Zoho SMTP Transporter ===");
  const smtp = await verifyZohoTransporter();
  if (smtp.ok) {
    console.log(
      `Zoho SMTP verified OK! (host=${smtp.host}, port=${smtp.port}, user=${smtp.user})`
    );
  } else {
    console.error("Zoho SMTP verification FAILED:", smtp);
    process.exitCode = 1;
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Verification error:", err);
  process.exit(1);
});
