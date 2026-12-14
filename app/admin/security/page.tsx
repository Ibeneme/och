import { redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import SecurityClient from "@/src/components/admin/SecurityClient";

export default async function AdminSecurityPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <SecurityClient
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
    />
  );
}
