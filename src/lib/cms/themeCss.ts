import {
  DEFAULT_DARK_PALETTE,
  DEFAULT_LIGHT_PALETTE,
  type PageThemeOverride,
  type ThemePalette,
} from "@/src/lib/cms/themeDefaults";
import type { SectionStyleOverride } from "@/src/lib/db/models/CmsPage";

export interface ThemeConfigDTO {
  light: ThemePalette;
  dark: ThemePalette;
  pageOverrides: PageThemeOverride[];
  updatedBy?: string | null;
  updatedAt?: string | null;
}

export const DEFAULT_THEME_CONFIG: ThemeConfigDTO = {
  light: { ...DEFAULT_LIGHT_PALETTE },
  dark: { ...DEFAULT_DARK_PALETTE },
  pageOverrides: [],
};

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function sanitizeHex(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!HEX_RE.test(trimmed)) return fallback;
  if (trimmed.length === 4) {
    return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`.toUpperCase();
  }
  return trimmed.toUpperCase();
}

export function hexToRgbTriplet(hex: string): string {
  const safe = sanitizeHex(hex, "#07162C").slice(1);
  const n = parseInt(safe, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `${r} ${g} ${b}`;
}

export function mergePalette(
  input: Partial<ThemePalette> | undefined,
  defaults: ThemePalette
): ThemePalette {
  return {
    bgPrimary: sanitizeHex(input?.bgPrimary, defaults.bgPrimary),
    bgSecondary: sanitizeHex(input?.bgSecondary, defaults.bgSecondary),
    bgTertiary: sanitizeHex(input?.bgTertiary, defaults.bgTertiary),
    textPrimary: sanitizeHex(input?.textPrimary, defaults.textPrimary),
    textSecondary: sanitizeHex(input?.textSecondary, defaults.textSecondary),
    accentBg: sanitizeHex(input?.accentBg, defaults.accentBg),
    accentText: sanitizeHex(input?.accentText, defaults.accentText),
    brandPrimary: sanitizeHex(input?.brandPrimary, defaults.brandPrimary),
    brandText: sanitizeHex(input?.brandText, defaults.brandText),
    borderColor: sanitizeHex(input?.borderColor, defaults.borderColor),
  };
}

function paletteVars(p: ThemePalette): string {
  return [
    `--och-bg-primary: ${p.bgPrimary};`,
    `--och-bg-primary-rgb: ${hexToRgbTriplet(p.bgPrimary)};`,
    `--och-bg-secondary: ${p.bgSecondary};`,
    `--och-bg-secondary-rgb: ${hexToRgbTriplet(p.bgSecondary)};`,
    `--och-bg-tertiary: ${p.bgTertiary};`,
    `--och-bg-tertiary-rgb: ${hexToRgbTriplet(p.bgTertiary)};`,
    `--och-text-primary: ${p.textPrimary};`,
    `--och-text-primary-rgb: ${hexToRgbTriplet(p.textPrimary)};`,
    `--och-text-secondary: ${p.textSecondary};`,
    `--och-text-secondary-rgb: ${hexToRgbTriplet(p.textSecondary)};`,
    `--och-accent-bg: ${p.accentBg};`,
    `--och-accent-bg-rgb: ${hexToRgbTriplet(p.accentBg)};`,
    `--och-accent-text: ${p.accentText};`,
    `--och-accent-text-rgb: ${hexToRgbTriplet(p.accentText)};`,
    `--och-brand-primary: ${p.brandPrimary};`,
    `--och-brand-primary-rgb: ${hexToRgbTriplet(p.brandPrimary)};`,
    `--och-brand-text: ${p.brandText};`,
    `--och-brand-text-rgb: ${hexToRgbTriplet(p.brandText)};`,
    `--och-border-color: ${p.borderColor};`,
    `--och-border-color-rgb: ${hexToRgbTriplet(p.borderColor)};`,
  ].join("\n  ");
}

function partialPaletteVars(p: Partial<ThemePalette> | undefined): string {
  if (!p) return "";
  const lines: string[] = [];
  const map: Array<[keyof ThemePalette, string]> = [
    ["bgPrimary", "--och-bg-primary"],
    ["bgSecondary", "--och-bg-secondary"],
    ["bgTertiary", "--och-bg-tertiary"],
    ["textPrimary", "--och-text-primary"],
    ["textSecondary", "--och-text-secondary"],
    ["accentBg", "--och-accent-bg"],
    ["accentText", "--och-accent-text"],
    ["brandPrimary", "--och-brand-primary"],
    ["brandText", "--och-brand-text"],
    ["borderColor", "--och-border-color"],
  ];
  for (const [k, cssVar] of map) {
    const val = p[k];
    if (typeof val === "string" && HEX_RE.test(val.trim())) {
      const hex = sanitizeHex(val, "#000000");
      lines.push(`${cssVar}: ${hex};`);
      lines.push(`${cssVar}-rgb: ${hexToRgbTriplet(hex)};`);
    }
  }
  return lines.join("\n  ");
}

function escapeAttr(s: string): string {
  return s.replace(/[^a-zA-Z0-9/_.-]/g, "");
}

/**
 * Generates CSS custom property declarations for Light Mode, Dark Mode,
 * and optional per-page / per-section overrides.
 * Scoped cleanly so `.och-site` surfaces immediately reflect saved tokens.
 */
export function buildThemeCss(theme: ThemeConfigDTO): string {
  const light = mergePalette(theme.light, DEFAULT_LIGHT_PALETTE);
  const dark = mergePalette(theme.dark, DEFAULT_DARK_PALETTE);

  const chunks: string[] = [
    `:root {\n  ${paletteVars(light)}\n}`,
    `html.dark {\n  ${paletteVars(dark)}\n}`,
  ];

  // Page & section overrides
  for (const ov of theme.pageOverrides || []) {
    const scope = escapeAttr(ov.scope);
    if (!scope) continue;
    const isSection = scope.includes(".");
    const selector = isSection
      ? `.och-site [data-cms-section="${scope}"]`
      : `.och-site[data-cms-page="${scope}"], .och-site [data-cms-page="${scope}"]`;

    const lightDecls = partialPaletteVars(ov.light);
    if (lightDecls) {
      chunks.push(`${selector} {\n  ${lightDecls}\n}`);
    }
    const darkDecls = partialPaletteVars(ov.dark);
    if (darkDecls) {
      chunks.push(`html.dark ${selector} {\n  ${darkDecls}\n}`);
    }
  }

  return chunks.join("\n\n");
}

/**
 * Converts a section-level styleOverride object into CSS rules scoped to
 * `[data-cms-section="<pageSlug>.<sectionId>"]`.
 */
export function buildSectionOverridesCss(
  overrides: Array<{ key: string; styleOverride?: SectionStyleOverride }>
): string {
  const rules: string[] = [];
  for (const item of overrides) {
    const ov = item.styleOverride;
    if (!ov) continue;
    const key = escapeAttr(item.key);
    if (!key) continue;

    const toDecls = (s?: SectionStyleOverride["light"]) => {
      if (!s) return "";
      const out: string[] = [];
      if (s.bg && HEX_RE.test(s.bg)) {
        out.push(`--och-bg-primary: ${s.bg};`);
        out.push(`--och-bg-primary-rgb: ${hexToRgbTriplet(s.bg)};`);
        out.push(`background-color: ${s.bg} !important;`);
      }
      if (s.cardBg && HEX_RE.test(s.cardBg)) {
        out.push(`--och-bg-secondary: ${s.cardBg};`);
        out.push(`--och-bg-secondary-rgb: ${hexToRgbTriplet(s.cardBg)};`);
      }
      if (s.text && HEX_RE.test(s.text)) {
        out.push(`--och-text-primary: ${s.text};`);
        out.push(`--och-text-primary-rgb: ${hexToRgbTriplet(s.text)};`);
        out.push(`color: ${s.text};`);
      }
      if (s.mutedText && HEX_RE.test(s.mutedText)) {
        out.push(`--och-text-secondary: ${s.mutedText};`);
        out.push(`--och-text-secondary-rgb: ${hexToRgbTriplet(s.mutedText)};`);
      }
      if (s.accent && HEX_RE.test(s.accent)) {
        out.push(`--och-accent-bg: ${s.accent};`);
        out.push(`--och-accent-bg-rgb: ${hexToRgbTriplet(s.accent)};`);
      }
      if (s.accentText && HEX_RE.test(s.accentText)) {
        out.push(`--och-accent-text: ${s.accentText};`);
        out.push(`--och-accent-text-rgb: ${hexToRgbTriplet(s.accentText)};`);
      }
      if (s.border && HEX_RE.test(s.border)) {
        out.push(`--och-border-color: ${s.border};`);
        out.push(`--och-border-color-rgb: ${hexToRgbTriplet(s.border)};`);
      }
      return out.join("\n  ");
    };

    const lightCss = toDecls(ov.light);
    if (lightCss) {
      rules.push(`.och-site [data-cms-section="${key}"] {\n  ${lightCss}\n}`);
    }
    const darkCss = toDecls(ov.dark);
    if (darkCss) {
      rules.push(`html.dark .och-site [data-cms-section="${key}"] {\n  ${darkCss}\n}`);
    }
  }
  return rules.join("\n\n");
}
