"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Plus,
  Search,
  ExternalLink,
  Pencil,
  Trash2,
  Layers,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import AdminShell, { type AdminUserInfo } from "./AdminShell";
import type { PageCategory } from "@/src/lib/db/models/CmsPage";

interface PageSummary {
  slug: string;
  route: string;
  category: PageCategory;
  title: Record<string, string>;
  status: "published" | "draft";
  sectionsCount: number;
  updatedBy: string | null;
  updatedAt: string | null;
}

const CATEGORIES: Array<{ id: string; label: string }> = [
  { id: "all", label: "All Pages" },
  { id: "global", label: "Global (Nav/Footer)" },
  { id: "core", label: "Core Pages" },
  { id: "services", label: "Services" },
  { id: "resources", label: "Resources & Careers" },
  { id: "locations", label: "Locations" },
  { id: "legal", label: "Legal" },
  { id: "custom", label: "Custom Pages" },
];

export default function PagesListClient({
  admin,
  initialPages,
}: {
  admin: AdminUserInfo;
  initialPages: PageSummary[];
}) {
  const router = useRouter();
  const [pages, setPages] = useState<PageSummary[]>(initialPages);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pages.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const titleEn = (p.title.en || "").toLowerCase();
      return (
        titleEn.includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.route.toLowerCase().includes(q)
      );
    });
  }, [pages, category, search]);

  const handleCreatePage = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setToast(null);
    const cleanSlug = (newSlug.trim() || newTitle.trim())
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    try {
      const res = await fetch("/api/cms/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: cleanSlug,
          category: "custom",
          status: "published",
          title: { en: newTitle.trim() },
          seo: {
            en: {
              title: newTitle.trim(),
              description: "",
            },
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "err", msg: data.error || "Failed to create page." });
      } else {
        setModalOpen(false);
        setNewTitle("");
        setNewSlug("");
        router.push(`/admin/pages/${data.page.slug}`);
      }
    } catch {
      setToast({ type: "err", msg: "Network error while creating page." });
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Delete custom page "${slug}" permanently?`)) return;
    setToast(null);
    const res = await fetch(`/api/cms/pages/${slug}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setToast({ type: "err", msg: data.error || "Could not delete page." });
    } else {
      setPages((prev) => prev.filter((p) => p.slug !== slug));
      setToast({ type: "ok", msg: `Deleted page "${slug}".` });
    }
  };

  return (
    <AdminShell
      admin={admin}
      title="Pages & Sections"
      subtitle="Edit every text string, section, CTA, image, and translation across your entire website."
      actions={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#07162C] px-4 py-2 text-xs font-bold text-[#E4B95A] hover:bg-[#0D2342] cursor-pointer"
        >
          <Plus size={15} /> New Custom Page
        </button>
      }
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

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="relative max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search pages by title or route..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#07162C]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => {
            const count =
              c.id === "all"
                ? pages.length
                : pages.filter((p) => p.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  category === c.id
                    ? "bg-[#07162C] text-[#E4B95A]"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {c.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Pages Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3.5">Page Title & Route</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5">Sections</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((p) => (
                <tr key={p.slug} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <FileText size={16} className="shrink-0 text-[#07162C]" />
                      <div>
                        <Link
                          href={`/admin/pages/${p.slug}`}
                          className="font-bold text-slate-900 hover:text-[#07162C] hover:underline"
                        >
                          {p.title.en || p.slug}
                        </Link>
                        <div className="font-mono text-xs text-slate-500">
                          {p.route === "__global__" ? "Global Site Element" : p.route}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700">
                      {p.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Layers size={13} /> {p.sectionsCount}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${
                        p.status === "published"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      {p.route !== "__global__" && (
                        <a
                          href={p.route}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          title="Open live page"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <Link
                        href={`/admin/pages/${p.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#07162C] px-3 py-1.5 text-xs font-bold text-[#E4B95A] hover:bg-[#0D2342]"
                      >
                        <Pencil size={12} /> Edit
                      </Link>
                      {p.category === "custom" && (
                        <button
                          type="button"
                          onClick={() => handleDelete(p.slug)}
                          className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                          title="Delete custom page"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-slate-500"
                  >
                    No pages match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Custom Page Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900">
                Create New Custom Page
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreatePage} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Page Title (English)
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    if (!newSlug) {
                      setNewSlug(
                        e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-+|-+$/g, "")
                      );
                    }
                  }}
                  placeholder="e.g. Community Events"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  URL Slug (published at /p/&lt;slug&gt;)
                </label>
                <input
                  type="text"
                  required
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value.toLowerCase())}
                  placeholder="community-events"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-[#07162C] px-4 py-2 text-xs font-bold text-[#E4B95A] disabled:opacity-60 cursor-pointer"
                >
                  {creating ? "Creating..." : "Create & Edit Page"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
