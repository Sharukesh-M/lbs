/**
 * Centralized timing, easing, and palette configuration
 * for the Logic Break Solutions Brand Intro (<BrandIntro />).
 *
 * Style: Handwritten Allura calligraphy + hand-drawn organic SVG ink shape
 *        + crisp Instrument Serif "Logic Break Solutions" display typography & tagline.
 * Pace:  Medium cinematic (~2.6s total).
 */

export const introConfig = {
  /** Legacy key kept for compatibility */
  sessionStorageKey: "lbs_brand_intro_seen_v1",

  /** Official tagline */
  tagline: "Break the Logic. Build the Extraordinary.",

  editorialCopy: {
    scriptLead: "Break the logic,",
    displayFirst: "Logic Break",
    displaySecond: "Solutions",
  },

  timings: {
    totalDurationMs: 2800,
    safetyTimeoutMs: 3800,
    stageLiftMs: 2050,
    stageLiftDurationSec: 0.72,
  },

  easing: {
    curtain: [0.76, 0, 0.24, 1] as const,
    precision: [0.16, 1, 0.3, 1] as const,
  },

  colors: {
    buttercream: "#F5EBDD",
    buttercreamSoft: "#FAF4EC",
    plumWine: "#592C46",
    violet: "#7C3AED",
    mistyBlue: "#C9DCE8",
    mistySoft: "#EBF3F8",
    gunmetal: "#343A40",
    white: "#FFFFFF",
  },
} as const;
