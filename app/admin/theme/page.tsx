import { redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import { getThemeConfigFromDb } from "@/src/lib/cms/serverData";
import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
} from "@/src/lib/db/models/ThemeConfig";
import ThemeEditorClient from "@/src/components/admin/ThemeEditorClient";

export default async function AdminThemePage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const theme = await getThemeConfigFromDb();

  return (
    <ThemeEditorClient
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialTheme={theme}
      defaults={{
        light: DEFAULT_LIGHT_PALETTE,
        dark: DEFAULT_DARK_PALETTE,
      }}
    />
  );
}
