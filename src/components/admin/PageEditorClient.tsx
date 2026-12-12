"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  ExternalLink,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Palette,
  Columns2,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  X,
  Monitor,
  Tablet,
  Smartphone,
  RefreshCw,
  Sun,
  Moon,
  PanelRightClose,
  PanelRightOpen,
  Loader2,
  Sparkles,
} from "lucide-react";
import AdminShell, { type AdminUserInfo } from "./AdminShell";
import type { CmsPageDTO, LanguageDTO } from "@/src/lib/cms/serverData";
import type { ICmsSection, SectionStyleOverride } from "@/src/lib/db/models/CmsPage";

const SECTION_TEMPLATES: Array<{
  type: string;
  label: string;
  desc: string;
  defaultData: Record<string, unknown>;
}> = [
  {
    type: "hero",
    label: "Hero Banner",
    desc: "Full-width dark banner with badge, headline, subtitle, image & CTAs",
    defaultData: {
      badge: "New Announcement",
      title: "Compassionate care tailored to your family",
      subtitle: "Edit this hero banner text, image URL, and buttons directly in any language.",
      ctaLabel: "Request Care",
      ctaHref: "/request-care",
      secondaryLabel: "Contact Us",
      secondaryHref: "/contact",
      imageUrl: "/images/home_a.jpg",
    },
  },
  {
    type: "cards",
    label: "Feature / Info Cards",
    desc: "Responsive 3-column bento cards with images, descriptions & links",
    defaultData: {
      badge: "Highlights",
      heading: "How we support your family",
      description: "Add, edit, or reorder cards dynamically below.",
      items: [
        {
          title: "Personalized Care Plan",
          description: "Built collaboratively with your family and physician.",
          imageUrl: "",
          linkLabel: "Learn more",
          linkHref: "/services/skilled-nursing",
        },
        {
          title: "Licensed Clinicians",
          description: "Experienced nurses, therapists, and certified aides.",
          imageUrl: "",
          linkLabel: "Meet leadership",
          linkHref: "/about-us/leadership",
        },
        {
          title: "Insurance Verification",
          description: "We confirm Medicare, Medicaid, and VA benefits upfront.",
          imageUrl: "",
          linkLabel: "Coverage options",
          linkHref: "/insurance-payment-options",
        },
      ],
    },
  },
  {
    type: "faq",
    label: "FAQ Accordion",
    desc: "Interactive expandable frequently asked questions",
    defaultData: {
      badge: "FAQ",
      heading: "Frequently Asked Questions",
      description: "Clear answers for clients, families, and referral partners.",
      items: [
        {
          question: "How quickly can home health care start?",
          answer: "Once we receive a physician referral or verify your coverage, our intake team typically schedules start-of-care within 24–48 hours.",
        },
        {
          question: "Which insurance plans do you accept?",
          answer: "We work with Medicare, Texas Medicaid (STAR+PLUS, STAR, STAR Kids, CHIP), VA Community Care, and private pay.",
        },
      ],
    },
  },
  {
    type: "split-image",
    label: "Split Image + Text",
    desc: "Two-column story section with bullet points, CTA & photo",
    defaultData: {
      badge: "Our Approach",
      heading: "Care that feels like home",
      body: "Our team coordinates directly with physicians, hospitals, and families across North Texas.",
      imageUrl: "/images/home_e.jpg",
      bullets: [
        "Nurse-founded clinical leadership since 2010",
        "Serving 8 counties across Dallas–Fort Worth",
        "Responsive local intake team",
      ],
      ctaLabel: "Schedule a consultation",
      ctaHref: "/request-care",
    },
  },
  {
    type: "cta",
    label: "Call-to-Action Banner",
    desc: "High-contrast navy & gold CTA strip",
    defaultData: {
      badge: "Get Started",
      heading: "Ready to talk through your care options?",
      description: "Call our Grand Prairie intake team or send a quick request online.",
      buttonLabel: "Request Care Today",
      buttonHref: "/request-care",
    },
  },
  {
    type: "rich-text",
    label: "Rich Content Block",
    desc: "Clean article card with heading, body text, and optional bullet list",
    defaultData: {
      badge: "Information",
      heading: "Section Heading",
      body: "Write your paragraph content here. Line breaks are preserved automatically.",
      items: ["Key point one", "Key point two"],
    },
  },
];

function formatFieldLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function isImageUrlField(key: string, value: string): boolean {
  return (
    /image|poster|photo|avatar|banner|logo/i.test(key) &&
    (value.startsWith("/") || value.startsWith("http"))
  );
}

function FieldEditor({
  fieldKey,
  value,
  enReference,
  showReference,
  onChange,
}: {
  fieldKey: string;
  value: unknown;
  enReference?: unknown;
  showReference: boolean;
  onChange: (next: unknown) => void;
}) {
  const label = formatFieldLabel(fieldKey);

  if (typeof value === "string" || value === undefined || value === null) {
    const strVal = typeof value === "string" ? value : "";
    const enStr = typeof enReference === "string" ? enReference : "";
    const isLong =
      strVal.length > 90 ||
      enStr.length > 90 ||
      /desc|body|paragraph|answer|subtitle|story|intro|quote|note|summary/i.test(
        fieldKey
      );

    return (
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-700">{label}</label>
        {showReference && enStr && (
          <div className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 border border-slate-200">
            <span className="font-bold text-slate-400 mr-1.5">EN:</span>
            {enStr}
          </div>
        )}
        {isLong ? (
          <textarea
            rows={3}
            value={strVal}
            placeholder={enStr || `Enter ${label.toLowerCase()}...`}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#07162C] focus:ring-2 focus:ring-[#E4B95A]/30"
          />
        ) : (
          <input
            type="text"
            value={strVal}
            placeholder={enStr || `Enter ${label.toLowerCase()}...`}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#07162C] focus:ring-2 focus:ring-[#E4B95A]/30"
          />
        )}
        {isImageUrlField(fieldKey, strVal) && (
          <div className="mt-1.5 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2">
            <img
              src={strVal}
              alt={label}
              className="h-12 w-20 rounded object-cover bg-slate-200"
            />
            <span className="text-[11px] font-mono text-slate-500 truncate">
              {strVal}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="rounded border-slate-300"
        />
        {label}
      </label>
    );
  }

  if (Array.isArray(value)) {
    const enArr = Array.isArray(enReference) ? enReference : [];
    const sampleItem = value[0] ?? enArr[0];
    const isObjectArray =
      sampleItem && typeof sampleItem === "object" && !Array.isArray(sampleItem);

    const addItem = () => {
      if (isObjectArray) {
        const template: Record<string, unknown> = {};
        for (const k of Object.keys(sampleItem as Record<string, unknown>)) {
          const v = (sampleItem as Record<string, unknown>)[k];
          template[k] = Array.isArray(v) ? [] : typeof v === "boolean" ? false : "";
        }
        onChange([...value, template]);
      } else {
        onChange([...value, ""]);
      }
    };

    const moveItem = (idx: number, dir: -1 | 1) => {
      const next = [...value];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return;
      [next[idx], next[target]] = [next[target], next[idx]];
      onChange(next);
    };

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {label} ({value.length})
          </span>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 rounded-lg bg-[#07162C] px-2.5 py-1 text-[11px] font-bold text-[#E4B95A] hover:bg-[#0D2342] cursor-pointer"
          >
            <Plus size={12} /> Add Item
          </button>
        </div>

        <div className="space-y-2.5">
          {value.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-3 space-y-2.5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="text-[11px] font-bold text-slate-400">
                  #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === value.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(value.filter((_, i) => i !== idx))}
                    className="rounded p-1 text-red-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>

              {isObjectArray && item && typeof item === "object" ? (
                <div className="grid gap-3">
                  {Object.keys(item as Record<string, unknown>).map((subKey) => (
                    <FieldEditor
                      key={subKey}
                      fieldKey={subKey}
                      value={(item as Record<string, unknown>)[subKey]}
                      enReference={
                        enArr[idx] && typeof enArr[idx] === "object"
                          ? (enArr[idx] as Record<string, unknown>)[subKey]
                          : undefined
                      }
                      showReference={showReference}
                      onChange={(nextSub) => {
                        const nextArr = [...value];
                        nextArr[idx] = {
                          ...(item as Record<string, unknown>),
                          [subKey]: nextSub,
                        };
                        onChange(nextArr);
                      }}
                    />
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={typeof item === "string" ? item : String(item ?? "")}
                  placeholder={typeof enArr[idx] === "string" ? enArr[idx] : "Enter item..."}
                  onChange={(e) => {
                    const nextArr = [...value];
                    nextArr[idx] = e.target.value;
                    onChange(nextArr);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-[#07162C]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (typeof value === "object" && value !== null) {
    const obj = value as Record<string, unknown>;
    const enObj =
      enReference && typeof enReference === "object"
        ? (enReference as Record<string, unknown>)
        : {};
    const keys = Array.from(new Set([...Object.keys(enObj), ...Object.keys(obj)]));

    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          {label}
        </p>
        <div className="grid gap-3">
          {keys.map((k) => (
            <FieldEditor
              key={k}
              fieldKey={k}
              value={obj[k]}
              enReference={enObj[k]}
              showReference={showReference}
              onChange={(nextVal) => onChange({ ...obj, [k]: nextVal })}
            />
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export default function PageEditorClient({
  admin,
  initialPage,
  languages,
}: {
  admin: AdminUserInfo;
  initialPage: CmsPageDTO;
  languages: LanguageDTO[];
}) {
  const [page, setPage] = useState<CmsPageDTO>(initialPage);
  const [activeLang, setActiveLang] = useState<string>("en");
  const [sideBySide, setSideBySide] = useState(false);
  const [openSectionId, setOpenSectionId] = useState<string | null>(
    initialPage.sections[0]?.id ?? null
  );
  const [stylePanelId, setStylePanelId] = useState<string | null>(null);
  const [seoOpen, setSeoOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Split-screen live preview controls
  const [showPreview, setShowPreview] = useState(true);
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [previewColorMode, setPreviewColorMode] = useState<"light" | "dark">("light");
  const [iframeLoading, setIframeLoading] = useState(true);
  const [iframeNonce, setIframeNonce] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Publish progress bar states
  const [saving, setSaving] = useState(false);
  const [saveProgress, setSaveProgress] = useState(0);
  const [saveStage, setSaveStage] = useState<string>("");
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const previewHref =
    page.route === "__global__"
      ? activeLang === "en"
        ? "/"
        : `/${activeLang}`
      : activeLang === "en"
      ? page.route
      : `/${activeLang}${page.route === "/" ? "" : page.route}`;

  const postLiveStateToIframe = useCallback(
    (nextPage: CmsPageDTO, colorMode?: "light" | "dark") => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      try {
        win.postMessage(
          { type: "OCH_CMS_PREVIEW_PAGE", page: nextPage },
          window.location.origin
        );
        if (colorMode) {
          win.postMessage(
            { type: "OCH_CMS_SET_COLOR_MODE", mode: colorMode },
            window.location.origin
          );
        }
      } catch {}
    },
    []
  );

  // Stream live edits to the right preview iframe instantaneously as you type
  useEffect(() => {
    if (!showPreview) return;
    postLiveStateToIframe(page);
  }, [page, showPreview, postLiveStateToIframe]);

  // Listen for preview iframe ready & inline double-click saves from inside the iframe
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;

      if (msg.type === "OCH_CMS_PREVIEW_READY") {
        setIframeLoading(false);
        postLiveStateToIframe(page, previewColorMode);
      } else if (msg.type === "OCH_CMS_INLINE_SAVED" && msg.page?.slug === page.slug) {
        setPage(msg.page as CmsPageDTO);
        setToast({
          type: "ok",
          msg: "Inline edit from live preview synced & published!",
        });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [page, previewColorMode, postLiveStateToIframe]);

  const handleToggleColorMode = (mode: "light" | "dark") => {
    setPreviewColorMode(mode);
    const win = iframeRef.current?.contentWindow;
    if (win) {
      try {
        win.postMessage(
          { type: "OCH_CMS_SET_COLOR_MODE", mode },
          window.location.origin
        );
      } catch {}
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setToast(null);
    setSaveProgress(15);
    setSaveStage("Validating & saving changes...");

    const t1 = setTimeout(() => {
      setSaveProgress(48);
      setSaveStage("Persisting localized sections & styles...");
    }, 220);

    const t2 = setTimeout(() => {
      setSaveProgress(76);
      setSaveStage("Revalidating Next.js server cache...");
    }, 550);

    try {
      const res = await fetch(`/api/cms/pages/${page.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: page.title,
          seo: page.seo,
          status: page.status,
          sections: page.sections.map((s, idx) => ({ ...s, order: idx })),
        }),
      });
      clearTimeout(t1);
      clearTimeout(t2);

      const data = await res.json();
      if (!res.ok) {
        setSaveProgress(0);
        setSaveStage("");
        setToast({ type: "err", msg: data.error || "Failed to publish changes." });
      } else {
        setSaveProgress(92);
        setSaveStage("Syncing live website preview...");
        setPage((prev) => ({
          ...prev,
          updatedAt: data.page.updatedAt,
          updatedBy: data.page.updatedBy,
        }));
        postLiveStateToIframe(page, previewColorMode);

        // Refresh the iframe to confirm SSR persistence cleanly
        if (showPreview) {
          setIframeLoading(true);
          setIframeNonce((n) => n + 1);
        }

        setTimeout(() => {
          setSaveProgress(100);
          setSaveStage("Published live ✓");
          setToast({
            type: "ok",
            msg: "Changes published & live on the website!",
          });
          setTimeout(() => {
            setSaveProgress(0);
            setSaveStage("");
          }, 2200);
        }, 420);
      }
    } catch {
      clearTimeout(t1);
      clearTimeout(t2);
      setSaveProgress(0);
      setSaveStage("");
      setToast({ type: "err", msg: "Network error while saving page." });
    } finally {
      setSaving(false);
    }
  };

  const updateSectionField = (
    sectionId: string,
    lang: string,
    fieldKey: string,
    nextVal: unknown
  ) => {
    setPage((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) => {
        if (sec.id !== sectionId) return sec;
        const langObj = { ...(sec.data?.[lang] || {}) };
        langObj[fieldKey] = nextVal;
        return {
          ...sec,
          data: {
            ...(sec.data || {}),
            [lang]: langObj,
          },
        };
      }),
    }));
  };

  const updateSectionStyle = (
    sectionId: string,
    mode: "light" | "dark",
    prop: keyof NonNullable<SectionStyleOverride["light"]>,
    val: string
  ) => {
    setPage((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) => {
        if (sec.id !== sectionId) return sec;
        const nextStyle: SectionStyleOverride = { ...(sec.styleOverride || {}) };
        nextStyle[mode] = {
          ...(nextStyle[mode] || {}),
          [prop]: val || undefined,
        };
        return { ...sec, styleOverride: nextStyle };
      }),
    }));
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    setPage((prev) => {
      const next = [...prev.sections];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, sections: next.map((s, i) => ({ ...s, order: i })) };
    });
  };

  const toggleVisibility = (sectionId: string) => {
    setPage((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId ? { ...s, visible: s.visible === false ? true : false } : s
      ),
    }));
  };

  const deleteSection = (sectionId: string) => {
    if (!confirm("Remove this section from the page?")) return;
    setPage((prev) => ({
      ...prev,
      sections: prev.sections
        .filter((s) => s.id !== sectionId)
        .map((s, i) => ({ ...s, order: i })),
    }));
  };

  const addSectionFromTemplate = (tpl: (typeof SECTION_TEMPLATES)[number]) => {
    const newId = `custom-${tpl.type}-${Date.now().toString(36)}`;
    const newSec: ICmsSection = {
      id: newId,
      type: tpl.type,
      label: tpl.label,
      order: page.sections.length,
      visible: true,
      isCustom: true,
      data: {
        en: JSON.parse(JSON.stringify(tpl.defaultData)),
      },
      styleOverride: {},
    };
    setPage((prev) => ({ ...prev, sections: [...prev.sections, newSec] }));
    setOpenSectionId(newId);
    setAddModalOpen(false);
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
      title={page.title.en || page.slug}
      subtitle={`Live Split Editor · ${page.route === "__global__" ? "Global Component" : page.route}`}
      actions={
        <>
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={13} /> Pages
          </Link>

          <select
            value={page.status}
            onChange={(e) =>
              setPage((p) => ({
                ...p,
                status: e.target.value as "published" | "draft",
              }))
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {showPreview ? (
              <>
                <PanelRightClose size={14} /> Hide Live Web
              </>
            ) : (
              <>
                <PanelRightOpen size={14} /> Show Live Web
              </>
            )}
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#07162C] px-4 py-2 text-xs font-bold text-[#E4B95A] hover:bg-[#0D2342] disabled:opacity-60 cursor-pointer"
          >
            {saving ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}
            {saving ? "Publishing..." : "Publish Changes"}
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

      <div
        className={`grid gap-5 items-start ${
          showPreview ? "xl:grid-cols-12" : "max-w-5xl mx-auto"
        }`}
      >
        {/* ================= LEFT PANE: CMS CONTROLS ================= */}
        <div className={showPreview ? "xl:col-span-5 space-y-4" : "space-y-4"}>
          {/* Language Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setActiveLang(lang.code);
                    setIframeLoading(true);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    activeLang === lang.code
                      ? "bg-[#07162C] text-[#E4B95A]"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>

            {activeLang !== "en" && (
              <button
                type="button"
                onClick={() => setSideBySide((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold cursor-pointer ${
                  sideBySide
                    ? "border-[#07162C] bg-[#07162C] text-[#E4B95A]"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                <Columns2 size={12} /> EN Ref
              </button>
            )}
          </div>

          {/* Collapsible SEO Metadata */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setSeoOpen((v) => !v)}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left hover:bg-slate-50 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {seoOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                <span className="text-xs font-bold text-slate-900">
                  Page Title & SEO ({activeLang.toUpperCase()})
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Title & Meta</span>
            </button>

            {seoOpen && (
              <div className="border-t border-slate-200 p-4 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Page Title ({activeLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={page.title?.[activeLang] || ""}
                    placeholder={page.title?.en || ""}
                    onChange={(e) =>
                      setPage((p) => ({
                        ...p,
                        title: { ...p.title, [activeLang]: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    SEO Meta Title ({activeLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={page.seo?.[activeLang]?.title || ""}
                    placeholder={page.seo?.en?.title || ""}
                    onChange={(e) =>
                      setPage((p) => ({
                        ...p,
                        seo: {
                          ...p.seo,
                          [activeLang]: {
                            title: e.target.value,
                            description: p.seo?.[activeLang]?.description || "",
                          },
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    SEO Meta Description ({activeLang.toUpperCase()})
                  </label>
                  <textarea
                    rows={2}
                    value={page.seo?.[activeLang]?.description || ""}
                    placeholder={page.seo?.en?.description || ""}
                    onChange={(e) =>
                      setPage((p) => ({
                        ...p,
                        seo: {
                          ...p.seo,
                          [activeLang]: {
                            title: p.seo?.[activeLang]?.title || "",
                            description: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sections Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sections ({page.sections.length})
            </h2>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#07162C] bg-white px-3 py-1.5 text-xs font-bold text-[#07162C] hover:bg-[#07162C] hover:text-[#E4B95A] transition cursor-pointer"
            >
              <Plus size={13} /> Add Block
            </button>
          </div>

          {/* Sections List */}
          <div className="space-y-3">
            {page.sections.map((section, idx) => {
              const isOpen = openSectionId === section.id;
              const isStyleOpen = stylePanelId === section.id;
              const enData = (section.data?.en || {}) as Record<string, unknown>;
              const activeData = (section.data?.[activeLang] || {}) as Record<
                string,
                unknown
              >;
              const allKeys = Array.from(
                new Set([...Object.keys(enData), ...Object.keys(activeData)])
              );

              return (
                <div
                  key={section.id}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    section.visible === false
                      ? "border-slate-200 opacity-60"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50/90 px-4 py-3 border-b border-slate-200">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSectionId(isOpen ? null : section.id)
                      }
                      className="flex items-center gap-2 text-left cursor-pointer min-w-0"
                    >
                      {isOpen ? (
                        <ChevronDown size={15} className="shrink-0 text-slate-500" />
                      ) : (
                        <ChevronRight size={15} className="shrink-0 text-slate-500" />
                      )}
                      <span className="rounded bg-[#07162C] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#E4B95A]">
                        #{idx + 1}
                      </span>
                      <span className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                        {section.label}
                      </span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="Section colors"
                        onClick={() =>
                          setStylePanelId(isStyleOpen ? null : section.id)
                        }
                        className={`rounded-lg border p-1.5 cursor-pointer ${
                          isStyleOpen
                            ? "border-[#07162C] bg-[#07162C] text-[#E4B95A]"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <Palette size={13} />
                      </button>
                      <button
                        type="button"
                        title={section.visible === false ? "Show" : "Hide"}
                        onClick={() => toggleVisibility(section.id)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        {section.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSection(idx, -1)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        disabled={idx === page.sections.length - 1}
                        onClick={() => moveSection(idx, 1)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSection(section.id)}
                        className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {isStyleOpen && (
                    <div className="border-b border-slate-200 bg-amber-50/40 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                          Section Colors ({section.id})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPage((prev) => ({
                              ...prev,
                              sections: prev.sections.map((s) =>
                                s.id === section.id ? { ...s, styleOverride: {} } : s
                              ),
                            }))
                          }
                          className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                        >
                          Reset Colors
                        </button>
                      </div>
                      <div className="grid gap-3">
                        {(["light", "dark"] as const).map((mode) => (
                          <div
                            key={mode}
                            className="rounded-xl border border-slate-200 bg-white p-3 space-y-2"
                          >
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              {mode} mode
                            </p>
                            {(
                              [
                                ["bg", "Background"],
                                ["cardBg", "Card BG"],
                                ["text", "Text"],
                                ["accent", "Accent"],
                                ["border", "Border"],
                              ] as Array<[keyof NonNullable<SectionStyleOverride["light"]>, string]>
                            ).map(([prop, lbl]) => {
                              const val = section.styleOverride?.[mode]?.[prop] || "";
                              return (
                                <div
                                  key={prop}
                                  className="flex items-center justify-between gap-2"
                                >
                                  <span className="text-xs text-slate-700">{lbl}</span>
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="color"
                                      value={/^#[0-9a-fA-F]{6}$/.test(val) ? val : "#07162C"}
                                      onChange={(e) =>
                                        updateSectionStyle(
                                          section.id,
                                          mode,
                                          prop,
                                          e.target.value.toUpperCase()
                                        )
                                      }
                                      className="h-7 w-8 rounded border border-slate-300 cursor-pointer"
                                    />
                                    <input
                                      type="text"
                                      placeholder="Inherit"
                                      value={val}
                                      onChange={(e) =>
                                        updateSectionStyle(
                                          section.id,
                                          mode,
                                          prop,
                                          e.target.value.toUpperCase()
                                        )
                                      }
                                      className="w-24 rounded border border-slate-300 px-2 py-1 font-mono text-[11px]"
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {isOpen && (
                    <div className="p-4 space-y-3.5">
                      {activeLang !== "en" && Object.keys(activeData).length === 0 && (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                          <span>
                            No <strong>{activeLang.toUpperCase()}</strong> copy yet — using EN fallback.
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setPage((prev) => ({
                                ...prev,
                                sections: prev.sections.map((s) =>
                                  s.id === section.id
                                    ? {
                                        ...s,
                                        data: {
                                          ...s.data,
                                          [activeLang]: JSON.parse(JSON.stringify(enData)),
                                        },
                                      }
                                    : s
                                ),
                              }))
                            }
                            className="shrink-0 rounded-lg bg-amber-900 px-2 py-1 text-[11px] font-bold text-white cursor-pointer"
                          >
                            Copy EN
                          </button>
                        </div>
                      )}

                      {allKeys.map((fieldKey) => {
                        const currentVal =
                          activeData[fieldKey] !== undefined
                            ? activeData[fieldKey]
                            : activeLang === "en"
                            ? enData[fieldKey]
                            : Array.isArray(enData[fieldKey])
                            ? enData[fieldKey]
                            : typeof enData[fieldKey] === "object" && enData[fieldKey] !== null
                            ? {}
                            : "";

                        return (
                          <FieldEditor
                            key={fieldKey}
                            fieldKey={fieldKey}
                            value={currentVal}
                            enReference={enData[fieldKey]}
                            showReference={sideBySide && activeLang !== "en"}
                            onChange={(nextVal) =>
                              updateSectionField(section.id, activeLang, fieldKey, nextVal)
                            }
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= RIGHT PANE: FULL LIVE WEB PREVIEW ================= */}
        {showPreview && (
          <div className="xl:col-span-7 xl:sticky xl:top-24">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-slate-900 shadow-xl h-[calc(100vh-8.5rem)] min-h-[620px]">
              {/* Browser Frame Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#07162C] px-3.5 py-2.5 text-white">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Sync
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-white/60 truncate">
                    <Sparkles size={11} className="text-[#E4B95A]" /> Double-click text inside preview to edit inline
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Viewport Switcher */}
                  <div className="inline-flex rounded-lg bg-white/10 p-0.5">
                    {(
                      [
                        ["desktop", Monitor, "Desktop"],
                        ["tablet", Tablet, "Tablet"],
                        ["mobile", Smartphone, "Mobile"],
                      ] as const
                    ).map(([id, Icon, lbl]) => (
                      <button
                        key={id}
                        type="button"
                        title={lbl}
                        onClick={() => setViewport(id)}
                        className={`rounded-md p-1.5 transition cursor-pointer ${
                          viewport === id
                            ? "bg-[#E4B95A] text-[#07162C]"
                            : "text-white/70 hover:text-white"
                        }`}
                      >
                        <Icon size={13} />
                      </button>
                    ))}
                  </div>

                  {/* Light / Dark Mode Preview Toggle */}
                  <div className="inline-flex rounded-lg bg-white/10 p-0.5">
                    <button
                      type="button"
                      title="Preview Light Mode"
                      onClick={() => handleToggleColorMode("light")}
                      className={`rounded-md p-1.5 cursor-pointer ${
                        previewColorMode === "light"
                          ? "bg-[#E4B95A] text-[#07162C]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      <Sun size={13} />
                    </button>
                    <button
                      type="button"
                      title="Preview Dark Mode"
                      onClick={() => handleToggleColorMode("dark")}
                      className={`rounded-md p-1.5 cursor-pointer ${
                        previewColorMode === "dark"
                          ? "bg-[#E4B95A] text-[#07162C]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      <Moon size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    title="Reload Preview"
                    onClick={() => {
                      setIframeLoading(true);
                      setIframeNonce((n) => n + 1);
                    }}
                    className="rounded-lg bg-white/10 p-1.5 text-white/75 hover:bg-white/20 hover:text-white cursor-pointer"
                  >
                    <RefreshCw size={13} className={iframeLoading ? "animate-spin" : ""} />
                  </button>

                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noreferrer"
                    title="Open in new tab"
                    className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] font-bold text-white/85 hover:bg-[#E4B95A] hover:text-[#07162C]"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Iframe Loading Progress Strip */}
              {iframeLoading && (
                <div className="h-1 w-full overflow-hidden bg-slate-800">
                  <div className="h-full w-2/3 animate-pulse bg-gradient-to-r from-[#E4B95A] via-amber-300 to-[#E4B95A]" />
                </div>
              )}

              {/* Live Webpage Iframe Container */}
              <div className="relative flex-1 overflow-auto bg-slate-800 flex justify-center">
                <iframe
                  key={`${previewHref}-${iframeNonce}`}
                  ref={iframeRef}
                  src={previewHref}
                  title="Live Webpage Preview"
                  onLoad={() => {
                    setIframeLoading(false);
                    postLiveStateToIframe(page, previewColorMode);
                  }}
                  className="h-full bg-white transition-all duration-300"
                  style={{
                    width:
                      viewport === "desktop"
                        ? "100%"
                        : viewport === "tablet"
                        ? "768px"
                        : "390px",
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Section Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Add New Section Block
                </h3>
                <p className="text-xs text-slate-500">
                  Choose a block template to append to this page — it appears immediately in the live preview.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {SECTION_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.type}
                  type="button"
                  onClick={() => addSectionFromTemplate(tpl)}
                  className="flex flex-col items-start rounded-xl border border-slate-200 p-4 text-left transition hover:border-[#07162C] hover:bg-slate-50 cursor-pointer"
                >
                  <span className="rounded-full bg-[#07162C] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#E4B95A]">
                    {tpl.type}
                  </span>
                  <span className="mt-2 text-sm font-bold text-slate-900">
                    {tpl.label}
                  </span>
                  <span className="mt-1 text-xs text-slate-500">{tpl.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
