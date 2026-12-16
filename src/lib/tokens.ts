/**
 * Centralized Design System Tokens for Logic Break Solutions.
 * Mirrors CSS custom properties defined in `src/app/globals.css`.
 */

export const brandColors = {
  buttercream: "#F5EBDD",
  buttercreamSoft: "#FAF4EC",
  lavender: "#EDE7FF",
  plumWine: "#592C46",
  plumWineDeep: "#421E33",
  mistyBlue: "#C9DCE8",
  mistyBlueSoft: "#EBF3F8",
  gunmetal: "#343A40",
  gunmetalMuted: "#596068",
  electricBlue: "#2563EB",
  electricBlueHover: "#1D4ED8",
  violet: "#7C3AED",
  white: "#FFFFFF",
} as const;

export const layoutTokens = {
  maxWidth: "max-w-7xl",
  containerPadding: "px-4 sm:px-6 lg:px-8",
  sectionY: "py-16 sm:py-20 lg:py-24",
  sectionYCompact: "py-12 sm:py-16",
} as const;

export const radiusTokens = {
  card: "rounded-[24px]",
  panel: "rounded-3xl",
  control: "rounded-xl",
  pill: "rounded-full",
} as const;
