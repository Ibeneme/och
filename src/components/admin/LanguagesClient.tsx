"use client";

import React, { useState } from "react";
import {
  Globe,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import AdminShell, { type AdminUserInfo } from "./AdminShell";
import type { LanguageDTO } from "@/src/lib/cms/serverData";

export default function LanguagesClient({
  admin,
  initialLanguages,
}: {
  admin: AdminUserInfo;
  initialLanguages: LanguageDTO[];
}) {
  const [languages, setLanguages] = useState<LanguageDTO[]>(initialLanguages);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [short, setShort] = useState("");
  const [flag, setFlag] = useState("🌐");
  const [rtl, setRtl] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch("/api/languages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim().toLowerCase(),
          name: name.trim(),
          short: (short.trim() || code.trim()).toUpperCase(),
          flag: flag.trim() || "🌐",
          rtl,
          enabled: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "err", msg: data.error || "Failed to add language." });
      } else {
        setLanguages((prev) => [...prev, data.language]);
        setCode("");
        setName("");
        setShort("");
        setFlag("🌐");
        setRtl(false);
        setToast({
          type: "ok",
          msg: `Added language "${data.language.name}" (${data.language.code}) — now live in the language switcher and Page Editor!`,
        });
      }
    } catch {
      setToast({ type: "err", msg: "Network error while adding language." });
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (lang: LanguageDTO) => {
    setToast(null);
    const res = await fetch(`/api/languages/${lang.code}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: !lang.enabled }),
    });
    const data = await res.json();
    if (!res.ok) {
      setToast({ type: "err", msg: data.error || "Failed to toggle language." });
    } else {
      setLanguages((prev) =>
        prev.map((l) => (l.code === lang.code ? { ...l, enabled: !lang.enabled } : l))
      );
      setToast({
        type: "ok",
        msg: `${lang.name} is now ${!lang.enabled ? "enabled" : "hidden"} on the public site.`,
      });
    }
  };

  const handleDelete = async (lang: LanguageDTO) => {
    if (!confirm(`Delete language "${lang.name}" (${lang.code})?`)) return;
    setToast(null);
    const res = await fetch(`/api/languages/${lang.code}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setToast({ type: "err", msg: data.error || "Failed to delete language." });
    } else {
      setLanguages((prev) => prev.filter((l) => l.code !== lang.code));
      setToast({ type: "ok", msg: `Deleted language "${lang.name}".` });
    }
  };

  return (
    <AdminShell
      admin={admin}
      title="Languages & Localization"
      subtitle="Enable, disable, or dynamically add new language variations for your public site and CMS editor."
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

      {/* Add Language Form */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={18} className="text-[#07162C]" />
          <h2 className="text-base font-bold text-slate-900">
            Add New Language Dynamically
          </h2>
        </div>

        <form
          onSubmit={handleAdd}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-end"
        >
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              ISO Code
            </label>
            <input
              type="text"
              required
              placeholder="e.g. ar, ja, vi"
              value={code}
              onChange={(e) => setCode(e.target.value.toLowerCase())}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. العربية / Tiếng Việt"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Short Label
            </label>
            <input
              type="text"
              placeholder="e.g. AR"
              value={short}
              onChange={(e) => setShort(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm uppercase"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Flag Emoji
            </label>
            <input
              type="text"
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#07162C] px-4 py-2.5 text-sm font-bold text-[#E4B95A] hover:bg-[#0D2342] disabled:opacity-60 cursor-pointer"
          >
            <Plus size={15} /> {saving ? "Adding..." : "Add Language"}
          </button>
        </form>

        <label className="mt-3 inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={rtl}
            onChange={(e) => setRtl(e.target.checked)}
            className="rounded border-slate-300"
          />
          Right-to-Left (RTL) layout (for Arabic, Hebrew, etc.)
        </label>
      </div>

      {/* Language Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {languages.map((lang) => (
          <div
            key={lang.code}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{lang.flag}</span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {lang.name}
                  </h3>
                  <p className="font-mono text-xs text-slate-500">
                    /{lang.code === "en" ? "" : lang.code} · {lang.short}
                    {lang.rtl ? " · RTL" : ""}
                  </p>
                </div>
              </div>
              {lang.isDefault ? (
                <span className="rounded-full bg-[#07162C] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#E4B95A]">
                  Default
                </span>
              ) : (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    lang.enabled
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {lang.enabled ? "Enabled" : "Disabled"}
                </span>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
              <a
                href={lang.code === "en" ? "/" : `/${lang.code}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#07162C]"
              >
                Open site <ExternalLink size={12} />
              </a>

              <div className="flex items-center gap-2">
                {!lang.isDefault && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleToggle(lang)}
                      className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {lang.enabled ? "Disable" : "Enable"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(lang)}
                      className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                      title="Delete language"
                    >
                      <Trash2 size={13} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
