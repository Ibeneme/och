import { redirect } from "next/navigation";
import { getAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import AdminUsersClient from "@/src/components/admin/AdminUsersClient";

export default async function AdminUsersPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  await ensureSeeded();
  await connectToDatabase();

  const docs = await AdminUser.find({})
    .select("-otpHash -otpSalt -passwordHash -passwordSalt -resetCodeHash -resetCodeSalt")
    .sort({ createdAt: 1 })
    .lean();

  const admins = docs.map((a) => ({
    id: String(a._id),
    email: a.email,
    name: a.name,
    role: a.role,
    status: a.status,
    lastLoginAt: a.lastLoginAt ? new Date(a.lastLoginAt).toISOString() : null,
    invitedBy: a.invitedBy ?? null,
    createdAt: a.createdAt ? new Date(a.createdAt).toISOString() : "",
  }));

  return (
    <AdminUsersClient
      currentAdmin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialAdmins={admins}
    />
  );
}
