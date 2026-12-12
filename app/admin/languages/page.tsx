import { redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import { getLanguagesFromDb } from "@/src/lib/cms/serverData";
import LanguagesClient from "@/src/components/admin/LanguagesClient";

export default async function AdminLanguagesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const languages = await getLanguagesFromDb(false);

  return (
    <LanguagesClient
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialLanguages={languages}
    />
  );
}
