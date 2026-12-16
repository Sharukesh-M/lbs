import {
  Allura,
  DM_Mono,
  Figtree,
  Instrument_Serif,
} from "next/font/google";

/**
 * Editorial typography hierarchy:
 * - Instrument Serif (`--font-display`): regular-weight expressive display & section headings
 * - Figtree (`--font-sans`): body copy, navigation, buttons, and descriptions
 * - DM Mono (`--font-mono`): small uppercase labels, section indices, and metadata
 * - Allura (`--font-greeting`): isolated calligraphic script for the hero "Hello!" signature
 */
export const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const sansFont = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const monoFont = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const greetingFont = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-greeting",
  display: "swap",
});

export const fontClassNames = `${displayFont.variable} ${sansFont.variable} ${monoFont.variable} ${greetingFont.variable}`;
