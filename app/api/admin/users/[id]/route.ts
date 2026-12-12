import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { AdminUser } from "@/src/lib/db/models/AdminUser";

const UpdateAdminSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  role: z.enum(["super_admin", "admin", "editor"]).optional(),
  status: z.enum(["active", "invited", "revoked"]).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  if (session.role === "editor") {
    return NextResponse.json(
      { error: "Insufficient permissions to modify administrators." },
      { status: 403 }
    );
  }

  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = UpdateAdminSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const target = await AdminUser.findById(id);
    if (!target) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    if (
      (target.role === "super_admin" || parsed.data.role === "super_admin") &&
      session.role !== "super_admin"
    ) {
      return NextResponse.json(
        { error: "Only a Super Admin can modify Super Admin roles." },
        { status: 403 }
      );
    }

    const willStopBeingActiveSuperAdmin =
      target.role === "super_admin" &&
      target.status !== "revoked" &&
      ((parsed.data.role && parsed.data.role !== "super_admin") ||
        parsed.data.status === "revoked");

    if (willStopBeingActiveSuperAdmin) {
      const activeSuperCount = await AdminUser.countDocuments({
        role: "super_admin",
        status: { $ne: "revoked" },
      });
      if (activeSuperCount <= 1) {
        return NextResponse.json(
          {
            error:
              "Cannot revoke or demote the last remaining active Super Admin.",
          },
          { status: 400 }
        );
      }
    }

    if (parsed.data.name) target.name = parsed.data.name;
    if (parsed.data.role) target.role = parsed.data.role;
    if (parsed.data.status) target.status = parsed.data.status;
    await target.save();

    return NextResponse.json({
      ok: true,
      admin: {
        id: String(target._id),
        email: target.email,
        name: target.name,
        role: target.role,
        status: target.status,
        lastLoginAt: target.lastLoginAt,
        invitedBy: target.invitedBy,
        createdAt: target.createdAt,
      },
    });
  } catch (err) {
    console.error("[Admin Users] PATCH error:", err);
    return NextResponse.json(
      { error: "Failed to update administrator." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { session, errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  if (session.role === "editor") {
    return NextResponse.json(
      { error: "Insufficient permissions to remove administrators." },
      { status: 403 }
    );
  }

  try {
    const { id } = await context.params;
    await connectToDatabase();

    const target = await AdminUser.findById(id);
    if (!target) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    if (target.role === "super_admin") {
      if (session.role !== "super_admin") {
        return NextResponse.json(
          { error: "Only a Super Admin can remove a Super Admin." },
          { status: 403 }
        );
      }
      const activeSuperCount = await AdminUser.countDocuments({
        role: "super_admin",
        status: { $ne: "revoked" },
      });
      if (activeSuperCount <= 1) {
        return NextResponse.json(
          {
            error:
              "You cannot remove the last remaining Super Admin. Invite and promote another Super Admin first.",
          },
          { status: 400 }
        );
      }
    }

    await AdminUser.findByIdAndDelete(id);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[Admin Users] DELETE error:", err);
    return NextResponse.json(
      { error: "Failed to remove administrator." },
      { status: 500 }
    );
  }
}
