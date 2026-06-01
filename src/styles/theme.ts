export type ThemeMode = "light" | "dark";

interface Colors {
  primary: string;
  secondary: string;
  accent: string;
  accentLight: string;
  highlight: string;
  highlightLight: string;
  text: string;
  textSecondary: string;
  textInverse: string;
  background: string;
  backgroundAlt: string;
  border: string;
  borderLight: string;
  success: string;
  headerBg: string;
  cardShadow: string;
  cardShadowHover: string;
}

const lightColors: Colors = {
  primary: "#1a1a2e",
  secondary: "#16213e",
  accent: "#0f3460",
  accentLight: "#e2e8f0",
  highlight: "#3b82f6",
  highlightLight: "rgba(59, 130, 246, 0.1)",
  text: "#1e293b",
  textSecondary: "#64748b",
  textInverse: "#ffffff",
  background: "#ffffff",
  backgroundAlt: "#f8fafc",
  border: "#e2e8f0",
  borderLight: "#f1f5f9",
  success: "#10b981",
  headerBg: "rgba(255, 255, 255, 0.95)",
  cardShadow:
    "0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)",
  cardShadowHover:
    "0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06)",
};

const darkColors: Colors = {
  primary: "#e2e8f0",
  secondary: "#cbd5e1",
  accent: "#93c5fd",
  accentLight: "#334155",
  highlight: "#60a5fa",
  highlightLight: "rgba(96, 165, 250, 0.15)",
  text: "#e2e8f0",
  textSecondary: "#94a3b8",
  textInverse: "#0f172a",
  background: "#0f172a",
  backgroundAlt: "#1e293b",
  border: "#334155",
  borderLight: "#1e293b",
  success: "#34d399",
  headerBg: "rgba(15, 23, 42, 0.95)",
  cardShadow:
    "0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)",
  cardShadowHover:
    "0 4px 6px rgba(0, 0, 0, 0.35), 0 2px 4px rgba(0, 0, 0, 0.25)",
};

const shared = {
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
    xxxl: "64px",
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    monoFamily: '"SF Mono", "Fira Code", "Fira Mono", Menlo, monospace',
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      xxl: "1.5rem",
      xxxl: "2rem",
      display: "2.5rem",
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
  },
  borderRadius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    full: "9999px",
  },
  maxWidth: "1100px",
  transition: "all 0.2s ease-in-out",
} as const;

export function createTheme(mode: ThemeMode) {
  return {
    ...shared,
    colors: mode === "dark" ? darkColors : lightColors,
  };
}

export const theme = createTheme("light");
export type Theme = ReturnType<typeof createTheme>;
