"use client";

import React, { useState } from "react";
import {
  Save,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ClipboardList,
  RotateCcw,
} from "lucide-react";
import AdminShell, { type AdminUserInfo } from "./AdminShell";
import { DEFAULT_FORM_URLS, type SiteFormUrls } from "@/src/context/CmsContext";
import type { ICmsSection } from "@/src/lib/db/models/CmsPage";

const FORM_ITEMS: Array<{
  urlKey: keyof SiteFormUrls;
  heightKey?: keyof SiteFormUrls;
  title: string;
  whereUsed: string;
  liveRoute: string;
  placeholder: string;
}> = [
  {
    urlKey: "requestCareFormUrl",
    heightKey: "requestCareFormHeight",
    title: "Request Care Form (HIPAA Jotform)",
    whereUsed: "Used on /request-care, /contact, and all 12 DFW city pages",
    liveRoute: "/request-care",
    placeholder: "https://form.jotform.com/262855342857165",
  },
  {
    urlKey: "referralsFormUrl",
    heightKey: "referralsFormHeight",
    title: "Patient Referrals Form (Jotform)",
    whereUsed: "Used on /referrals for physicians, hospitals & case managers",
    liveRoute: "/referrals",
    placeholder: "https://form.jotform.com/262856103710149",
  },
  {
    urlKey: "cnaApplicationFormUrl",
    heightKey: "cnaApplicationFormHeight",
    title: "CNA / Home Health Aide Application Form",
    whereUsed: "Used on /careers/cna-home-health-aide-application",
    liveRoute: "/careers/cna-home-health-aide-application",
    placeholder: "https://api.leadconnectorhq.com/widget/form/CVmf48hEsjtgJ7Wim2tX",
  },
  {
    urlKey: "serviceAreaMapUrl",
    title: "Service Area Interactive Map Embed",
    whereUsed: "Used on /about-us (Commitment to Quality section)",
    liveRoute: "/about-us",
    placeholder: "https://www.openstreetmap.org/export/embed.html?...",
  },
];

export default function FormsManagerClient({
  admin,
  initialForms,
  globalSiteSections,
  globalSiteTitle,
  globalSiteSeo,
}: {
  admin: AdminUserInfo;
  initialForms: SiteFormUrls;
  globalSiteSections: ICmsSection[];
  globalSiteTitle: Record<string, string>;
  globalSiteSeo: Record<string, { title: string; description: string }>;
}) {
  const [forms, setForms] = useState<SiteFormUrls>(initialForms);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("");
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const handleSave = async () => {
    setSaving(true);
    setToast(null);
    setProgress(22);
    setStage("Validating form embed URLs...");

    const t1 = setTimeout(() => {
      setProgress(68);
      setStage("Updating embedded forms across all pages...");
    }, 260);

    try {
      const hasFormsSection = globalSiteSections.some((s) => s.id === "forms");
      const nextSections: ICmsSection[] = hasFormsSection
        ? globalSiteSections.map((s) =>
            s.id === "forms"
              ? {
                  ...s,
                  data: {
                    en: { ...forms },
                    es: { ...forms },
                  },
                }
              : s
          )
        : [
            ...globalSiteSections,
            {
              id: "forms",
              type: "form-urls",
              label: "Embedded Form URLs",
              order: globalSiteSections.length,
              visible: true,
              data: {
                en: { ...forms },
                es: { ...forms },
              },
            },
          ];

      const res = await fetch("/api/cms/pages/global-site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: globalSiteTitle,
          seo: globalSiteSeo,
          status: "published",
          sections: nextSections.map((s, idx) => ({ ...s, order: idx })),
        }),
      });
      clearTimeout(t1);
      const data = await res.json();
      if (!res.ok) {
        setProgress(0);
        setStage("");
        setToast({ type: "err", msg: data.error || "Failed to save form URLs." });
      } else {
        setProgress(100);
        setStage("Form URLs published live ✓");
        setToast({
          type: "ok",
          msg: "All form & embed URLs saved and published immediately!",
        });
        setTimeout(() => {
          setProgress(0);
          setStage("");
        }, 2200);
      }
    } catch {
      clearTimeout(t1);
      setProgress(0);
      setStage("");
      setToast({ type: "err", msg: "Network error while saving form URLs." });
    } finally {
      setSaving(false);
    }
  };

  const progressBarNode =
    progress > 0 ? (
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#07162C]">
            {progress < 100 ? (
              <Loader2 size={13} className="animate-spin text-[#C89B3C]" />
            ) : (
              <CheckCircle2 size={13} className="text-emerald-600" />
            )}
            {stage}
          </span>
          <span className="font-mono text-[11px] font-bold text-slate-500">
            {progress}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#07162C] via-[#C89B3C] to-emerald-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    ) : null;

  return (
    <AdminShell
      admin={admin}
      progressBar={progressBarNode}
      title="Forms & Embed URLs"
      subtitle="Update Jotform, LeadConnector application, and map embed URLs across the entire website in one place."
      actions={
        <>
          <button
            type="button"
            onClick={() => setForms({ ...DEFAULT_FORM_URLS })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw size={13} /> Reset Defaults
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#07162C] px-4 py-2 text-xs font-bold text-[#E4B95A] hover:bg-[#0D2342] disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saving ? "Publishing..." : "Save & Publish Forms"}
          </button>
        </>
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

      <div className="space-y-5">
        {FORM_ITEMS.map((item) => (
          <div
            key={item.urlKey}
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#07162C] text-[#E4B95A]">
                  <ClipboardList size={18} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-500">{item.whereUsed}</p>
                </div>
              </div>

              <a
                href={item.liveRoute}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#07162C]"
              >
                Test Page <ExternalLink size={12} />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-12">
              <div className={item.heightKey ? "sm:col-span-9" : "sm:col-span-12"}>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Embed URL
                </label>
                <input
                  type="url"
                  value={String(forms[item.urlKey] || "")}
                  placeholder={item.placeholder}
                  onChange={(e) =>
                    setForms((prev) => ({
                      ...prev,
                      [item.urlKey]: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-[#07162C] focus:bg-white focus:ring-2 focus:ring-[#E4B95A]/30"
                />
              </div>

              {item.heightKey && (
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Iframe Height
                  </label>
                  <input
                    type="text"
                    value={String(forms[item.heightKey] || "")}
                    placeholder="690px"
                    onChange={(e) =>
                      setForms((prev) => ({
                        ...prev,
                        [item.heightKey!]: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-[#07162C] focus:bg-white"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
