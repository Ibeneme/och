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

export const DEFAULT_LIGHT_PALETTE: ThemePalette = {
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
