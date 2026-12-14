"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Pencil,
  Check,
  X,
  ExternalLink,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useCms } from "@/src/context/CmsContext";
import { useLanguage } from "@/src/context/LanguageContext";
import { stripLocale } from "@/src/i18n/config";
import type { CmsPageDTO } from "@/src/lib/cms/serverData";

interface FieldItem {
  path: Array<string | number>;
  fieldLabel: string;
  value: string;
}

interface MatchResult {
  pageSlug: string;
  pageTitle: string;
  sectionId: string;
  sectionLabel: string;
  fields: FieldItem[];
}

function normalizeText(raw: string): string {
  return raw
    .replace(/\s+/g, " ")
    .replace(/\s+\.$/, "")
    .trim();
}

function formatPathLabel(path: Array<string | number>): string {
  return path
    .map((p) =>
      typeof p === "number"
        ? `#${p + 1}`
        : p
            .replace(/([A-Z])/g, " $1")
            .replace(/[_-]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase())
    )
    .join(" › ");
}

function collectAllStringFields(
  obj: unknown,
  prefix: Array<string | number> = [],
  out: Array<{ path: Array<string | number>; value: string; norm: string }> = []
) {
  if (typeof obj === "string") {
    const norm = normalizeText(obj);
    if (norm.length >= 2) {
      out.push({ path: prefix, value: obj, norm });
    }
    return out;
  }
  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) {
      collectAllStringFields(obj[i], [...prefix, i], out);
    }
    return out;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      if (/href|url|image|poster|video|height/i.test(k)) continue;
      collectAllStringFields(v, [...prefix, k], out);
    }
  }
  return out;
}

function matchBlockFields(
  langObj: Record<string, unknown>,
  targetNorm: string
): { fields: FieldItem[]; score: number } | null {
  const all = collectAllStringFields(langObj);

  // 1. Exact full-sentence / full-block match
  for (const item of all) {
    if (item.norm === targetNorm) {
      return {
        score: 100,
        fields: [
          {
            path: item.path,
            fieldLabel: formatPathLabel(item.path),
            value: item.value,
          },
        ],
      };
    }
  }

  // 2. Compound sentence match (e.g., heading + headingHighlight rendered inside one <h1>/<h2>)
  const contained = all.filter(
    (item) => item.norm.length >= 3 && targetNorm.includes(item.norm)
  );
  if (contained.length >= 2) {
    // Pick up to 3 non-overlapping parts whose combined length covers most of the sentence
    const sorted = contained.sort((a, b) => targetNorm.indexOf(a.norm) - targetNorm.indexOf(b.norm));
    const picked: typeof contained = [];
    let coveredLen = 0;
    for (const c of sorted) {
      if (picked.some((p) => p.norm.includes(c.norm) || c.norm.includes(p.norm))) continue;
      picked.push(c);
      coveredLen += c.norm.length;
      if (picked.length >= 3) break;
    }
    if (picked.length >= 2 && coveredLen >= targetNorm.length * 0.6) {
      return {
        score: 95,
        fields: picked.map((p) => ({
          path: p.path,
          fieldLabel: formatPathLabel(p.path),
          value: p.value,
        })),
      };
    }
  }

  // 3. Close prefix / suffix match (e.g. decorative count or punctuation)
  let best: { fields: FieldItem[]; score: number } | null = null;
  for (const item of all) {
    if (
      targetNorm.length >= 4 &&
      (targetNorm.startsWith(item.norm) || item.norm.startsWith(targetNorm)) &&
      Math.abs(targetNorm.length - item.norm.length) <= 10
    ) {
      const candidate = {
        score: 88,
        fields: [
          {
            path: item.path,
            fieldLabel: formatPathLabel(item.path),
            value: item.value,
          },
        ],
      };
      if (!best || candidate.score > best.score) best = candidate;
    } else if (
      targetNorm.length >= 8 &&
      item.norm.length >= 8 &&
      (item.norm.includes(targetNorm) || targetNorm.includes(item.norm))
    ) {
      const ratio =
        Math.min(item.norm.length, targetNorm.length) /
        Math.max(item.norm.length, targetNorm.length);
      const score = Math.round(60 + ratio * 25);
      if (!best || score > best.score) {
        best = {
          score,
          fields: [
            {
              path: item.path,
              fieldLabel: formatPathLabel(item.path),
              value: item.value,
            },
          ],
        };
      }
    }
  }

  return best;
}

function setValueAtPath(
  root: Record<string, unknown>,
  path: Array<string | number>,
  nextValue: string
): Record<string, unknown> {
  const clone = JSON.parse(JSON.stringify(root)) as Record<string, unknown>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let cursor: any = clone;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = path[i];
    if (cursor[seg] === undefined || cursor[seg] === null) {
      cursor[seg] = typeof path[i + 1] === "number" ? [] : {};
    }
    cursor = cursor[seg];
  }
  cursor[path[path.length - 1]] = nextValue;
  return clone;
}

const BLOCK_TEXT_SELECTOR = "h1, h2, h3, h4, h5, p, blockquote, li, a, button";

export default function LiveInlineEditor() {
  const { pages, updatePageLocal } = useCms();
  const { locale } = useLanguage();
  const pathname = usePathname();

  const [isAdmin, setIsAdmin] = useState(false);
  const [inIframe, setInIframe] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [editing, setEditing] = useState<{
    match: MatchResult;
    drafts: string[];
    rect: { top: number; left: number };
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{
    type: "loading" | "ok" | "err";
    text: string;
  } | null>(null);

  const firstInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setInIframe(window.self !== window.top);
    let cancelled = false;
    fetch("/api/auth/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && d?.authenticated) {
          setIsAdmin(true);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const resolveRouteSlug = useCallback((): string => {
    const clean = stripLocale(pathname || "/");
    if (clean === "/") return "home";
    const found = Object.values(pages).find((p) => p.route === clean);
    if (found) return found.slug;
    if (clean.startsWith("/home-health-care/")) return "home-health-care";
    return clean.replace(/^\//, "");
  }, [pathname, pages]);

  const findFieldForElement = useCallback(
    (el: HTMLElement): MatchResult | null => {
      const rawText = el.innerText || el.textContent || "";
      const norm = normalizeText(rawText);
      if (!norm || norm.length < 2 || norm.length > 2500) return null;

      const candidates: Array<{ slug: string; sectionId?: string }> = [];

      const secEl = el.closest("[data-cms-section]") as HTMLElement | null;
      if (secEl?.dataset.cmsSection) {
        const key = secEl.dataset.cmsSection;
        const dotIdx = key.lastIndexOf(".");
        if (dotIdx > 0) {
          candidates.push({
            slug: key.slice(0, dotIdx),
            sectionId: key.slice(dotIdx + 1),
          });
        }
      }

      if (el.closest("header")) {
        candidates.push({ slug: "global-navbar", sectionId: "navbar" });
      }
      if (el.closest("footer")) {
        candidates.push({ slug: "global-footer", sectionId: "footer" });
      }

      const routeSlug = resolveRouteSlug();
      candidates.push({ slug: routeSlug });
      candidates.push({ slug: "global-site", sectionId: "identity" });
      candidates.push({ slug: "global-navbar" });
      candidates.push({ slug: "global-footer" });

      let bestMatch: (MatchResult & { score: number }) | null = null;

      for (const cand of candidates) {
        const page = pages[cand.slug];
        if (!page) continue;
        const sections = cand.sectionId
          ? page.sections.filter((s) => s.id === cand.sectionId)
          : page.sections;

        for (const sec of sections) {
          const searchLangs = locale === "en" ? ["en"] : [locale, "en"];
          for (const langKey of searchLangs) {
            const langObj = sec.data?.[langKey];
            if (!langObj) continue;
            const hit = matchBlockFields(langObj, norm);
            if (hit && (!bestMatch || hit.score > bestMatch.score)) {
              bestMatch = {
                pageSlug: page.slug,
                pageTitle: page.title?.en || page.slug,
                sectionId: sec.id,
                sectionLabel: sec.label,
                fields: hit.fields,
                score: hit.score,
              };
              if (bestMatch.score >= 95) return bestMatch;
            }
          }
        }
      }

      return bestMatch;
    },
    [locale, pages, resolveRouteSlug]
  );

  useEffect(() => {
    if (!isAdmin || !enabled) return;

    const onDblClick = (e: MouseEvent) => {
      const rawTarget = e.target as HTMLElement | null;
      if (!rawTarget) return;
      if (rawTarget.closest("[data-och-live-editor]")) return;

      // Prefer the enclosing full sentence / heading / paragraph block first!
      const blockEl = rawTarget.closest(BLOCK_TEXT_SELECTOR) as HTMLElement | null;
      const tryEls: HTMLElement[] = [];
      if (blockEl) tryEls.push(blockEl);
      if (rawTarget !== blockEl) tryEls.push(rawTarget);
      if (blockEl?.parentElement) tryEls.push(blockEl.parentElement);

      let match: MatchResult | null = null;
      let anchorEl: HTMLElement | null = null;
      for (const el of tryEls) {
        const m = findFieldForElement(el);
        if (m) {
          match = m;
          anchorEl = el;
          break;
        }
      }

      if (!match || !anchorEl) return;

      e.preventDefault();
      e.stopPropagation();

      // Clear browser's default single-word double-click highlight
      try {
        window.getSelection()?.removeAllRanges();
      } catch {}

      const rect = anchorEl.getBoundingClientRect();
      const modalWidth = Math.min(540, window.innerWidth - 32);
      const estimatedHeight = match.fields.length > 1 ? 440 : 350;
      const top = Math.min(
        Math.max(16, rect.bottom + 12),
        Math.max(16, window.innerHeight - estimatedHeight - 24)
      );
      const left = Math.min(
        Math.max(16, rect.left),
        Math.max(16, window.innerWidth - modalWidth - 16)
      );

      setEditing({
        match,
        drafts: match.fields.map((f) => f.value),
        rect: { top, left },
      });
    };

    const onClickWhileEditing = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (editing && target && !target.closest("[data-och-live-editor]")) {
        e.preventDefault();
      }
    };

    document.addEventListener("dblclick", onDblClick, true);
    document.addEventListener("click", onClickWhileEditing, true);
    return () => {
      document.removeEventListener("dblclick", onDblClick, true);
      document.removeEventListener("click", onClickWhileEditing, true);
    };
  }, [isAdmin, enabled, editing, findFieldForElement]);

  useEffect(() => {
    if (editing && firstInputRef.current) {
      const el = firstInputRef.current;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [editing?.match.sectionId, editing?.match.fields[0]?.fieldLabel]);

  const handleSaveInline = async () => {
    if (!editing) return;
    const { match, drafts } = editing;
    const page = pages[match.pageSlug];
    if (!page) return;

    setSaving(true);
    setProgress(18);
    setStatusMsg({
      type: "loading",
      text: `Saving changes (${locale.toUpperCase()})...`,
    });

    const tick1 = setTimeout(() => setProgress(56), 180);
    const tick2 = setTimeout(() => setProgress(84), 460);

    try {
      const nextSections = page.sections.map((sec) => {
        if (sec.id !== match.sectionId) return sec;
        let updatedLang = (sec.data?.[locale] ||
          (locale !== "en"
            ? JSON.parse(JSON.stringify(sec.data?.en || {}))
            : {})) as Record<string, unknown>;

        match.fields.forEach((field, idx) => {
          updatedLang = setValueAtPath(updatedLang, field.path, drafts[idx] ?? "");
        });

        return {
          ...sec,
          data: {
            ...(sec.data || {}),
            [locale]: updatedLang,
          },
        };
      });

      const optimisticPage: CmsPageDTO = {
        ...page,
        sections: nextSections,
      };

      updatePageLocal(page.slug, optimisticPage);

      const res = await fetch(`/api/cms/pages/${page.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: page.title,
          seo: page.seo,
          status: page.status,
          sections: nextSections.map((s, idx) => ({ ...s, order: idx })),
        }),
      });

      clearTimeout(tick1);
      clearTimeout(tick2);

      const data = await res.json();
      if (!res.ok) {
        updatePageLocal(page.slug, page);
        setProgress(0);
        setStatusMsg({
          type: "err",
          text: data.error || "Failed to save edit.",
        });
      } else {
        setProgress(100);
        setEditing(null);
        setStatusMsg({
          type: "ok",
          text: `Saved & published live (${locale.toUpperCase()}) ✓`,
        });

        if (window.parent && window.parent !== window) {
          try {
            window.parent.postMessage(
              {
                type: "OCH_CMS_INLINE_SAVED",
                page: optimisticPage,
              },
              window.location.origin
            );
          } catch {}
        }

        setTimeout(() => {
          setProgress(0);
          setStatusMsg(null);
        }, 2500);
      }
    } catch {
      clearTimeout(tick1);
      clearTimeout(tick2);
      setProgress(0);
      setStatusMsg({
        type: "err",
        text: "Network error while saving inline edit.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (!isAdmin) return null;

  const routeSlug = resolveRouteSlug();

  return (
    <>
      {enabled && (
        <style>{`
          .och-site [data-cms-section] h1:hover,
          .och-site [data-cms-section] h2:hover,
          .och-site [data-cms-section] h3:hover,
          .och-site [data-cms-section] h4:hover,
          .och-site [data-cms-section] p:hover,
          .och-site [data-cms-section] li:hover,
          .och-site [data-cms-section] a:hover {
            outline: 1.5px dashed rgba(228, 185, 90, 0.8);
            outline-offset: 4px;
            border-radius: 6px;
            cursor: text;
          }
        `}</style>
      )}

      {/* Top Live Save Progress Bar */}
      {(progress > 0 || statusMsg) && (
        <div
          data-och-live-editor="progress"
          className="fixed top-0 left-0 right-0 z-[10000] pointer-events-none"
        >
          <div className="h-1.5 w-full bg-slate-900/20 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#E4B95A] via-amber-400 to-emerald-400 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          {statusMsg && (
            <div className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#07162C] px-4 py-2 text-xs font-semibold text-white shadow-xl">
              {statusMsg.type === "loading" && (
                <Loader2 size={14} className="animate-spin text-[#E4B95A]" />
              )}
              {statusMsg.type === "ok" && (
                <CheckCircle2 size={14} className="text-emerald-400" />
              )}
              {statusMsg.type === "err" && (
                <AlertCircle size={14} className="text-red-400" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>
      )}

      {/* Spacious Full-Sentence & Paragraph Inline Editor */}
      {editing && (
        <div
          data-och-live-editor="popover"
          className="fixed z-[9999] w-[min(540px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#07162C]/20 shadow-2xl"
          style={{
            top: editing.rect.top,
            left: editing.rect.left,
            backgroundColor: "#ffffff",
            color: "#0f172a",
          }}
        >
          <div className="flex items-center justify-between bg-[#07162C] px-4 py-3 text-white">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#E4B95A] truncate">
                {editing.match.pageTitle} · {editing.match.sectionLabel} ({locale.toUpperCase()})
              </p>
              <p className="text-xs font-semibold text-white truncate">
                Edit full sentence or paragraph
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-4 space-y-3.5 max-h-[65vh] overflow-y-auto">
            {editing.match.fields.map((field, idx) => {
              const val = editing.drafts[idx] ?? "";
              const computedRows = Math.min(8, Math.max(3, Math.ceil(val.length / 60)));
              return (
                <div key={`${field.fieldLabel}-${idx}`} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">
                      {field.fieldLabel}
                    </label>
                    <span className="text-[10px] text-slate-400">
                      {val.length} chars
                    </span>
                  </div>
                  <textarea
                    ref={idx === 0 ? firstInputRef : undefined}
                    rows={computedRows}
                    value={val}
                    style={{
                      backgroundColor: "#f8fafc",
                      color: "#0f172a",
                      borderColor: "#cbd5e1",
                    }}
                    onChange={(e) => {
                      const next = [...editing.drafts];
                      next[idx] = e.target.value;
                      setEditing((prev) => (prev ? { ...prev, drafts: next } : null));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setEditing(null);
                      } else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                        e.preventDefault();
                        handleSaveInline();
                      }
                    }}
                    className="w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed outline-none focus:border-[#07162C] focus:ring-2 focus:ring-[#E4B95A]/40"
                  />
                </div>
              );
            })}

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-400">
                ⌘/Ctrl + Enter to save · Esc to close
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveInline}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#07162C] px-4 py-2 text-xs font-bold text-[#E4B95A] hover:bg-[#0D2342] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <Check size={13} />
                  )}
                  Save & Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Admin Live-Edit Toolbar */}
      <div
        data-och-live-editor="dock"
        className="fixed bottom-4 right-4 z-[9990] flex items-center gap-2 rounded-full border border-white/15 bg-[#07162C]/95 p-1.5 pl-3.5 text-white shadow-2xl backdrop-blur-md"
      >
        <Sparkles size={14} className="text-[#E4B95A] shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold text-white/85">
          {enabled
            ? "Double-click any sentence or paragraph to edit"
            : "Live Edit paused"}
        </span>
        <button
          type="button"
          onClick={() => {
            setEnabled((v) => !v);
            setEditing(null);
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
            enabled
              ? "bg-[#E4B95A] text-[#07162C]"
              : "bg-white/10 text-white/80 hover:bg-white/20"
          }`}
        >
          <Pencil size={12} />
          {enabled ? "Live Edit: ON" : "Live Edit: OFF"}
        </button>

        {!inIframe && (
          <a
            href={`/admin/pages/${routeSlug}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-white hover:border-[#E4B95A] hover:text-[#E4B95A]"
          >
            CMS Studio <ExternalLink size={11} />
          </a>
        )}
      </div>
    </>
  );
}
