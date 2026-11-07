/**
 * Faith Associates design tokens.
 * Keep in sync with CSS custom properties in `src/app/globals.css`.
 * Prefer CSS vars in markup (`var(--blue)` / Tailwind theme colors).
 * Use this module only when a value is needed in JS (charts, canvas, etc.).
 */

export const color = {
  background: "#ffffff",
  foreground: "#091322",
  ink: "#091322",
  navy: "#070d18",
  navyDeep: "#04070d",
  navyRaised: "#0f1b2c",
  muted: "#64748b",
  line: "rgba(15, 23, 42, 0.08)",
  blue: "#1d63ed",
  blueDark: "#154cbd",
  blueLight: "#3b82f6",
  teal: "#0d9488",
  cyan: "#06b6d4",
  red: "#f43f5e",
  redDark: "#e11d48",
  gold: "#f59e0b",
  emerald: "#10b981",
  soft: "#f8fafc",
  softStrong: "#f1f5f9",
  headerInk: "#091322",
  headerSurface: "rgba(255, 255, 255, 0.85)",
  headerLine: "rgba(15, 23, 42, 0.08)",
  headerMuted: "#64748b",
  fieldBorder: "#cbd5e1",
  fieldLabel: "#334155",
  fieldHint: "#64748b",
  focusRing: "rgba(29, 99, 237, 0.85)",
} as const;

export const role = {
  /** Brand identity, labels, links */
  brand: color.blue,
  /** Primary actions only (CTAs) */
  action: color.red,
  /** Dark surfaces / inverted bands */
  surfaceDark: color.navy,
  /** Cool page tint behind soft sections */
  surfaceSoft: color.soft,
  /** Body / ink */
  text: color.ink,
  /** Secondary copy */
  textMuted: color.muted,
} as const;

export const radius = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "2rem",
  pill: "9999px",
} as const;

export const motion = {
  easeSpring: "cubic-bezier(0.16, 1, 0.3, 1)",
  easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  durationFast: "200ms",
  durationNormal: "300ms",
  durationMedia: "500ms",
} as const;

export const layout = {
  maxWidth: "1280px",
  sectionGutterDesktop: "48px",
  sectionGutterMobile: "24px",
} as const;

