export interface ThemePalette {
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  textPrimary: string;
  textSecondary: string;
  accentBg: string;
  accentText: string;
  brandPrimary: string;
  brandText: string;
  borderColor: string;
}

export interface PageThemeOverride {
  scope: string; // e.g. "home", "about-us", "home.hero"
  label: string;
  light?: Partial<ThemePalette>;
  dark?: Partial<ThemePalette>;
}

/** White, sky blue and yellow. Mapped to short names in src/styles/site.css. */
export const DEFAULT_LIGHT_PALETTE: ThemePalette = {
  bgPrimary: "#FFFFFF",
  bgSecondary: "#FFFFFF",
  bgTertiary: "#E2F3FE",
  textPrimary: "#0F3150",
  textSecondary: "#29425A",
  accentBg: "#FFC82E",
  accentText: "#0F3150",
  brandPrimary: "#0A5CAB",
  brandText: "#FFFFFF",
  borderColor: "#B7CDDD",
};

/**
 * The colors every site started with before the December 2026 redesign. The
 * database saved a full copy, so a saved theme that still equals these was
 * never customized and should follow the new defaults (see currentLightPalette).
 */
const ORIGINAL_LIGHT_PALETTE: ThemePalette = {
  bgPrimary: "#F4F4F2",
  bgSecondary: "#FFFFFF",
  bgTertiary: "#E9EAE5",
  textPrimary: "#07162C",
  textSecondary: "#5B6B7C",
  accentBg: "#E4B95A",
  accentText: "#07162C",
  brandPrimary: "#07162C",
  brandText: "#FFFFFF",
  borderColor: "#E2E8F0",
};

export function currentLightPalette(saved: ThemePalette): ThemePalette {
  const untouched = (Object.keys(ORIGINAL_LIGHT_PALETTE) as (keyof ThemePalette)[]).every(
    (k) => saved[k].toUpperCase() === ORIGINAL_LIGHT_PALETTE[k]
  );
  return untouched ? { ...DEFAULT_LIGHT_PALETTE } : saved;
}

export const DEFAULT_DARK_PALETTE: ThemePalette = {
  bgPrimary: "#0B1322",
  bgSecondary: "#121D31",
  bgTertiary: "#1B2A44",
  textPrimary: "#E6ECF5",
  textSecondary: "#AAB6C8",
  accentBg: "#E4B95A",
  accentText: "#07162C",
  brandPrimary: "#0F2542",
  brandText: "#FFFFFF",
  borderColor: "#26354D",
};
