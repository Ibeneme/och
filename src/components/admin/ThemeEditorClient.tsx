"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Sun,
  Moon,
  RotateCcw,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Loader2,
  RefreshCw,
} from "lucide-react";
import AdminShell, { type AdminUserInfo } from "./AdminShell";
import type { ThemeConfigDTO } from "@/src/lib/cms/themeCss";
import type {
  PageThemeOverride,
  ThemePalette,
} from "@/src/lib/db/models/ThemeConfig";

const TOKEN_FIELDS: Array<{
  key: keyof ThemePalette;
  label: string;
  hint: string;
}> = [
  { key: "bgPrimary", label: "Primary Background", hint: "Main page canvas background" },
  { key: "bgSecondary", label: "Secondary / Card Background", hint: "Cards, panels & surfaces" },
  { key: "bgTertiary", label: "Tertiary / Pill Background", hint: "Badges, callouts & subtle sections" },
  { key: "textPrimary", label: "Primary Text", hint: "Headings and primary body text" },
  { key: "textSecondary", label: "Secondary / Muted Text", hint: "Subtitles, captions & metadata" },
  { key: "accentBg", label: "Accent / Button Background", hint: "Gold highlights & accent CTAs" },
  { key: "accentText", label: "Accent / Button Text", hint: "Text sitting on accent buttons" },
  { key: "brandPrimary", label: "Brand Primary Surface", hint: "Dark navy banners, footer & primary buttons" },
  { key: "brandText", label: "Brand Surface Text", hint: "Text sitting on brand primary surfaces" },
  { key: "borderColor", label: "Border Color", hint: "Card outlines and dividers" },
];

function ColorField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const safePicker = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#07162C";
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2.5">
      <div className="min-w-0">
        <p className="text-xs font-bold text-slate-900">{label}</p>
        <p className="text-[11px] text-slate-500 truncate">{hint}</p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <input
          type="color"
          value={safePicker}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-transparent p-0.5"
          aria-label={label}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          maxLength={7}
          className="w-24 rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 font-mono text-xs font-semibold text-slate-900 focus:border-[#07162C] focus:bg-white outline-none"
        />
      </div>
    </div>
  );
}

export default function ThemeEditorClient({
  admin,
  initialTheme,
  defaults,
}: {
  admin: AdminUserInfo;
  initialTheme: ThemeConfigDTO;
  defaults: { light: ThemePalette; dark: ThemePalette };
}) {
  const [light, setLight] = useState<ThemePalette>({ ...initialTheme.light });
  const [dark, setDark] = useState<ThemePalette>({ ...initialTheme.dark });
  const [overrides, setOverrides] = useState<PageThemeOverride[]>(
    initialTheme.pageOverrides || []
  );
  const [activeMode, setActiveMode] = useState<"light" | "dark">("light");
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [saveProgress, setSaveProgress] = useState(0);
  const [saveStage, setSaveStage] = useState("");
  const [iframeLoading, setIframeLoading] = useState(true);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [newScope, setNewScope] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const syncIframe = useCallback(
    (nextTheme: ThemeConfigDTO, mode: "light" | "dark") => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      try {
        win.postMessage(
          { type: "OCH_CMS_PREVIEW_THEME", theme: nextTheme },
          window.location.origin
        );
        win.postMessage(
          { type: "OCH_CMS_SET_COLOR_MODE", mode },
          window.location.origin
        );
      } catch {}
    },
    []
  );

  // Stream theme changes live into right iframe as you drag color pickers!
  useEffect(() => {
    syncIframe({ light, dark, pageOverrides: overrides }, activeMode);
  }, [light, dark, overrides, activeMode, syncIframe]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "OCH_CMS_PREVIEW_READY") {
        setIframeLoading(false);
        syncIframe({ light, dark, pageOverrides: overrides }, activeMode);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [light, dark, overrides, activeMode, syncIframe]);

  const handleSave = async () => {
    setSaving(true);
    setToast(null);
    setSaveProgress(20);
    setSaveStage("Saving Light & Dark theme colors...");
    const t1 = setTimeout(() => {
      setSaveProgress(65);
      setSaveStage("Revalidating CSS custom properties across site...");
    }, 280);

    try {
      const res = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ light, dark, pageOverrides: overrides }),
      });
      clearTimeout(t1);
      const data = await res.json();
      if (!res.ok) {
        setSaveProgress(0);
        setSaveStage("");
        setToast({ type: "err", msg: data.error || "Failed to save theme." });
      } else {
        setSaveProgress(100);
        setSaveStage("Theme published live ✓");
        setToast({
          type: "ok",
          msg: "Theme colors saved & published live!",
        });
        setTimeout(() => {
          setSaveProgress(0);
          setSaveStage("");
        }, 2200);
      }
    } catch {
      clearTimeout(t1);
      setSaveProgress(0);
      setSaveStage("");
      setToast({ type: "err", msg: "Network error while saving theme." });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset all Light & Dark colors and page overrides to defaults?")) {
      return;
    }
    setResetting(true);
    setToast(null);
    setSaveProgress(35);
    setSaveStage("Restoring original brand palette...");
    try {
      const res = await fetch("/api/theme", { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setSaveProgress(0);
        setSaveStage("");
        setToast({ type: "err", msg: data.error || "Failed to reset defaults." });
      } else {
        setLight({ ...defaults.light });
        setDark({ ...defaults.dark });
        setOverrides([]);
        setSaveProgress(100);
        setSaveStage("Defaults restored ✓");
        setToast({ type: "ok", msg: "Theme reset to original brand defaults." });
        setTimeout(() => {
          setSaveProgress(0);
          setSaveStage("");
        }, 2000);
      }
    } catch {
      setSaveProgress(0);
      setSaveStage("");
      setToast({ type: "err", msg: "Network error while resetting theme." });
    } finally {
      setResetting(false);
    }
  };

  const addOverride = () => {
    const scope = newScope.trim();
    if (!scope) return;
    if (overrides.some((o) => o.scope === scope)) {
      setToast({ type: "err", msg: `Override for "${scope}" already exists.` });
      return;
    }
    setOverrides([
      ...overrides,
      {
        scope,
        label: newLabel.trim() || scope,
        light: { bgPrimary: light.bgPrimary, textPrimary: light.textPrimary },
        dark: { bgPrimary: dark.bgPrimary, textPrimary: dark.textPrimary },
      },
    ]);
    setNewScope("");
    setNewLabel("");
  };

  const progressBarNode =
    saveProgress > 0 ? (
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#07162C]">
            {saveProgress < 100 ? (
              <Loader2 size={13} className="animate-spin text-[#C89B3C]" />
            ) : (
              <CheckCircle2 size={13} className="text-emerald-600" />
            )}
            {saveStage}
          </span>
          <span className="font-mono text-[11px] font-bold text-slate-500">
            {saveProgress}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#07162C] via-[#C89B3C] to-emerald-500 transition-all duration-300 ease-out"
            style={{ width: `${saveProgress}%` }}
          />
        </div>
      </div>
    ) : null;

  return (
    <AdminShell
      admin={admin}
      fullWidth
      progressBar={progressBarNode}
      title="Theme & Color Editor"
      subtitle="Edit Light & Dark Mode colors on the left — watch the full live website update immediately on the right."
      actions={
        <>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Open Site <ExternalLink size={13} />
          </a>
          <button
            type="button"
            disabled={resetting}
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-red-50 hover:border-red-300 hover:text-red-700 cursor-pointer"
          >
            <RotateCcw size={13} />
            {resetting ? "Resetting..." : "Reset Defaults"}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#07162C] px-4 py-2 text-xs font-bold text-[#E4B95A] hover:bg-[#0D2342] disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saving ? "Publishing..." : "Save & Publish Theme"}
          </button>
        </>
      }
    >
      {toast && (
        <div
          className={`mb-4 flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-semibold ${
            toast.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {toast.type === "ok" ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
          <span>{toast.msg}</span>
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-12 items-start">
        {/* LEFT: Color Pickers & Page Overrides */}
        <div className="xl:col-span-5 space-y-5">
          {/* Mode Switcher */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-2">
            <div className="inline-flex gap-1 w-full">
              <button
                type="button"
                onClick={() => setActiveMode("light")}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                  activeMode === "light"
                    ? "bg-[#07162C] text-[#E4B95A]"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Sun size={14} /> Light Mode Tokens
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("dark")}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                  activeMode === "dark"
                    ? "bg-[#07162C] text-[#E4B95A]"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Moon size={14} /> Dark Mode Tokens
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-100/70 p-4 space-y-2.5">
            <div className="flex items-center justify-between pb-1">
              <h2 className="text-sm font-bold text-slate-900">
                {activeMode === "light" ? "Light Mode Colors" : "Dark Mode Colors"}
              </h2>
              <button
                type="button"
                onClick={() =>
                  activeMode === "light"
                    ? setLight({ ...defaults.light })
                    : setDark({ ...defaults.dark })
                }
                className="text-[11px] font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Reset {activeMode}
              </button>
            </div>
            {TOKEN_FIELDS.map((f) => (
              <ColorField
                key={`${activeMode}-${f.key}`}
                label={f.label}
                hint={f.hint}
                value={activeMode === "light" ? light[f.key] : dark[f.key]}
                onChange={(val) =>
                  activeMode === "light"
                    ? setLight((prev) => ({ ...prev, [f.key]: val }))
                    : setDark((prev) => ({ ...prev, [f.key]: val }))
                }
              />
            ))}
          </div>

          {/* Per-Page / Per-Section Overrides */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              Per-Page / Per-Section Overrides
            </h2>
            <p className="text-xs text-slate-500">
              Target a page (<code className="bg-slate-100 px-1 rounded">home</code>) or section (<code className="bg-slate-100 px-1 rounded">home.about-trust</code>).
            </p>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="Scope (e.g. home.about-trust)"
                value={newScope}
                onChange={(e) => setNewScope(e.target.value)}
                className="flex-1 min-w-[140px] rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Label"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-32 rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={addOverride}
                className="inline-flex items-center gap-1 rounded-xl bg-[#07162C] px-3 py-2 text-xs font-bold text-[#E4B95A] cursor-pointer"
              >
                <Plus size={13} /> Add
              </button>
            </div>

            {overrides.map((ov, idx) => (
              <div
                key={ov.scope}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">
                    {ov.label} <code className="text-[10px] text-slate-500">{ov.scope}</code>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOverrides((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                {(
                  [
                    ["bgPrimary", "Background"],
                    ["bgSecondary", "Card BG"],
                    ["textPrimary", "Text"],
                    ["accentBg", "Accent"],
                  ] as Array<[keyof ThemePalette, string]>
                ).map(([tokenKey, lbl]) => {
                  const val = ov[activeMode]?.[tokenKey] || "";
                  return (
                    <div key={tokenKey} className="flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-600">{lbl} ({activeMode})</span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={
                            /^#[0-9a-fA-F]{6}$/.test(val)
                              ? val
                              : activeMode === "light"
                              ? light[tokenKey]
                              : dark[tokenKey]
                          }
                          onChange={(e) => {
                            const v = e.target.value.toUpperCase();
                            setOverrides((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? {
                                      ...item,
                                      [activeMode]: {
                                        ...(item[activeMode] || {}),
                                        [tokenKey]: v,
                                      },
                                    }
                                  : item
                              )
                            );
                          }}
                          className="h-6 w-7 rounded border border-slate-300 cursor-pointer"
                        />
                        <input
                          type="text"
                          placeholder="Inherit"
                          value={val}
                          onChange={(e) => {
                            const v = e.target.value.toUpperCase();
                            setOverrides((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? {
                                      ...item,
                                      [activeMode]: {
                                        ...(item[activeMode] || {}),
                                        [tokenKey]: v || undefined,
                                      },
                                    }
                                  : item
                              )
                            );
                          }}
                          className="w-20 rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[11px]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: FULL LIVE WEBSITE PREVIEW */}
        <div className="xl:col-span-7 xl:sticky xl:top-24">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-slate-900 shadow-xl h-[calc(100vh-8.5rem)] min-h-[620px]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#07162C] px-4 py-2.5 text-white">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Color Sync ({activeMode})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveMode((m) => (m === "light" ? "dark" : "light"))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#E4B95A] hover:text-[#07162C] cursor-pointer"
                >
                  {activeMode === "light" ? <Moon size={12} /> : <Sun size={12} />}
                  Switch to {activeMode === "light" ? "Dark" : "Light"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (iframeRef.current) {
                      setIframeLoading(true);
                      iframeRef.current.src = "/";
                    }
                  }}
                  className="rounded-lg bg-white/10 p-1.5 text-white/75 hover:bg-white/20 cursor-pointer"
                >
                  <RefreshCw size={13} className={iframeLoading ? "animate-spin" : ""} />
                </button>
              </div>
            </div>

            {iframeLoading && (
              <div className="h-1 w-full overflow-hidden bg-slate-800">
                <div className="h-full w-2/3 animate-pulse bg-gradient-to-r from-[#E4B95A] via-amber-300 to-[#E4B95A]" />
              </div>
            )}

            <iframe
              ref={iframeRef}
              src="/"
              title="Live Theme Preview"
              onLoad={() => {
                setIframeLoading(false);
                syncIframe({ light, dark, pageOverrides: overrides }, activeMode);
              }}
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
