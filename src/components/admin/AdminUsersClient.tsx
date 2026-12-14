"use client";

import React, { useState } from "react";
import {
  UserPlus,
  Trash2,
  Shield,
  Mail,
  CheckCircle2,
  AlertCircle,
  Ban,
  RefreshCw,
} from "lucide-react";
import AdminShell, { type AdminUserInfo } from "./AdminShell";

interface AdminRecord {
  id: string;
  email: string;
  name: string;
  role: "super_admin" | "admin" | "editor";
  status: "active" | "invited" | "revoked";
  lastLoginAt: string | null;
  invitedBy: string | null;
  createdAt: string;
}

export default function AdminUsersClient({
  currentAdmin,
  initialAdmins,
}: {
  currentAdmin: AdminUserInfo;
  initialAdmins: AdminRecord[];
}) {
  const [admins, setAdmins] = useState<AdminRecord[]>(initialAdmins);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"super_admin" | "admin" | "editor">(
    "super_admin"
  );
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const activeSuperAdmins = admins.filter(
    (a) => a.role === "super_admin" && a.status !== "revoked"
  );

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role,
          password: password.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "err", msg: data.error || "Failed to add admin." });
      } else {
        setAdmins((prev) => {
          const exists = prev.some((x) => x.id === data.admin.id);
          return exists
            ? prev.map((x) => (x.id === data.admin.id ? data.admin : x))
            : [...prev, data.admin];
        });
        setName("");
        setEmail("");
        setPassword("");
        setRole("super_admin");
        setToast({
          type: "ok",
          msg: data.emailSent
            ? `Added ${data.admin.email} and emailed login link + temporary password (${data.temporaryPassword})!`
            : `Added ${data.admin.email} (temporary password: ${data.temporaryPassword}), but email failed: ${data.emailError}`,
        });
      }
    } catch {
      setToast({ type: "err", msg: "Network error while adding admin." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (target: AdminRecord) => {
    const nextStatus = target.status === "revoked" ? "active" : "revoked";
    setToast(null);
    const res = await fetch(`/api/admin/users/${target.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const data = await res.json();
    if (!res.ok) {
      setToast({ type: "err", msg: data.error || "Could not update status." });
    } else {
      setAdmins((prev) =>
        prev.map((a) => (a.id === target.id ? data.admin : a))
      );
      setToast({
        type: "ok",
        msg:
          nextStatus === "revoked"
            ? `Revoked access for ${target.email}.`
            : `Restored access for ${target.email}.`,
      });
    }
  };

  const handleRoleChange = async (
    target: AdminRecord,
    nextRole: "super_admin" | "admin" | "editor"
  ) => {
    setToast(null);
    const res = await fetch(`/api/admin/users/${target.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: nextRole }),
    });
    const data = await res.json();
    if (!res.ok) {
      setToast({ type: "err", msg: data.error || "Could not update role." });
    } else {
      setAdmins((prev) =>
        prev.map((a) => (a.id === target.id ? data.admin : a))
      );
      setToast({ type: "ok", msg: `Updated role for ${target.email}.` });
    }
  };

  const handleDelete = async (target: AdminRecord) => {
    if (!confirm(`Permanently remove administrator ${target.email}?`)) return;
    setToast(null);
    const res = await fetch(`/api/admin/users/${target.id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setToast({ type: "err", msg: data.error || "Could not remove admin." });
    } else {
      setAdmins((prev) => prev.filter((a) => a.id !== target.id));
      setToast({ type: "ok", msg: `Removed ${target.email} from CMS Studio.` });
    }
  };

  return (
    <AdminShell
      admin={currentAdmin}
      title="Admin & Owner Management"
      subtitle="Manage CMS owners and administrators—add new admins or remove/revoke access anytime."
    >
      {toast && (
        <div
          className={`mb-6 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
            toast.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {toast.type === "ok" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Add Admin Form */}
      {currentAdmin.role !== "editor" && (
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus size={18} className="text-[#07162C]" />
            <h2 className="text-base font-bold text-slate-900">
              Add New Owner / Administrator
            </h2>
          </div>

          <form
            onSubmit={handleInvite}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 items-end"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#07162C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@example.com"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#07162C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Initial Password (Optional)
              </label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Auto-generated if blank"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#07162C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Role
              </label>
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "super_admin" | "admin" | "editor")
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#07162C]"
              >
                {currentAdmin.role === "super_admin" && (
                  <option value="super_admin">Owner (Full Rights)</option>
                )}
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#07162C] px-4 py-2.5 text-sm font-bold text-[#E4B95A] hover:bg-[#0D2342] disabled:opacity-60 cursor-pointer"
            >
              <Mail size={15} />
              {submitting ? "Adding..." : "Add & Send Email"}
            </button>
          </form>
        </div>
      )}

      {/* Admins Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            All Administrators ({admins.length})
          </h2>
          <span className="text-xs text-slate-500">
            Owners hold full equal rights and can add, revoke, or remove other administrators
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3.5">Administrator</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Last Login</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {admins.map((a) => {
                const isLastSuper =
                  a.role === "super_admin" &&
                  a.status !== "revoked" &&
                  activeSuperAdmins.length <= 1;
                const isSelf = a.id === currentAdmin.id;

                return (
                  <tr key={a.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">
                        {a.name}{" "}
                        {isSelf && (
                          <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500">{a.email}</div>
                      {a.invitedBy && (
                        <div className="text-[11px] text-slate-400">
                          Added by {a.invitedBy}
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {currentAdmin.role !== "editor" && !isLastSuper ? (
                        <select
                          value={a.role}
                          onChange={(e) =>
                            handleRoleChange(
                              a,
                              e.target.value as "super_admin" | "admin" | "editor"
                            )
                          }
                          disabled={
                            a.role === "super_admin" &&
                            currentAdmin.role !== "super_admin"
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                        >
                          <option value="super_admin">Owner (Super Admin)</option>
                          <option value="admin">Admin</option>
                          <option value="editor">Editor</option>
                        </select>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#07162C] px-2.5 py-1 text-[11px] font-bold text-[#E4B95A]">
                          <Shield size={11} /> Owner (Super Admin)
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${
                          a.status === "active"
                            ? "bg-emerald-100 text-emerald-700"
                            : a.status === "invited"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-xs text-slate-600">
                      {a.lastLoginAt
                        ? new Date(a.lastLoginAt).toLocaleString()
                        : "Not signed in yet"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {currentAdmin.role !== "editor" && (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isLastSuper}
                            title={
                              isLastSuper
                                ? "At least one active owner is required"
                                : a.status === "revoked"
                                ? "Restore access"
                                : "Revoke access"
                            }
                            onClick={() => handleToggleStatus(a)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            {a.status === "revoked" ? (
                              <>
                                <RefreshCw size={12} /> Restore
                              </>
                            ) : (
                              <>
                                <Ban size={12} /> Revoke
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            disabled={isLastSuper}
                            title={
                              isLastSuper
                                ? "At least one active owner is required"
                                : "Remove administrator"
                            }
                            onClick={() => handleDelete(a)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
