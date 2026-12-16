import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "@/data/site";

export interface LayeredLogoAssets {
  brainSrc: string;
  fragmentsSrc?: string;
  orbitSrc?: string;
  wordmarkSrc?: string;
}

export interface ResolvedBrandLogo {
  mode: "flattened" | "layered" | "none";
  /** Single flattened logo path (e.g. /brand/logo.png or /brand/logo.svg) */
  src: string | null;
  /** Optional dark-surface logo variant */
  darkSrc: string | null;
  /** Optional independent SVG/PNG layers for separate scene animation */
  layers: LayeredLogoAssets | null;
  alt: string;
  width: number;
  height: number;
}

const BRAND_PUBLIC_DIR = path.join(process.cwd(), "public", "brand");

const FLATTENED_CANDIDATES = [
  "logo.svg",
  "logo.png",
  "logo.webp",
  "logo.jpg",
  "logo.jpeg",
];

function fileExistsInBrandDir(filename: string): boolean {
  try {
    return fs.existsSync(path.join(BRAND_PUBLIC_DIR, filename));
  } catch {
    return false;
  }
}

/**
 * Resolves the company logo from either `siteConfig.brandLogo` or files placed
 * directly in `public/brand/`.
 *
 * Supports:
 * 1. Separate SVG/transparent layers (`brain.svg`, `fragments.svg`, `orbit.svg`, `wordmark.svg`)
 * 2. A single flattened logo asset (`logo.png`, `logo.svg`, `logo.webp`, `logo.jpg`)
 * 3. Safe typographic fallback when no asset file is present yet (never redraws the logo).
 */
export function resolveBrandLogo(): ResolvedBrandLogo {
  const { brandLogo } = siteConfig;

  // Check for explicit layered SVG assets in public/brand/
  if (fileExistsInBrandDir("brain.svg")) {
    return {
      mode: "layered",
      src: brandLogo.src ?? (fileExistsInBrandDir("logo.svg") ? "/brand/logo.svg" : null),
      darkSrc: brandLogo.darkSrc,
      layers: {
        brainSrc: "/brand/brain.svg",
        fragmentsSrc: fileExistsInBrandDir("fragments.svg")
          ? "/brand/fragments.svg"
          : undefined,
        orbitSrc: fileExistsInBrandDir("orbit.svg")
          ? "/brand/orbit.svg"
          : undefined,
        wordmarkSrc: fileExistsInBrandDir("wordmark.svg")
          ? "/brand/wordmark.svg"
          : undefined,
      },
      alt: brandLogo.alt,
      width: brandLogo.width,
      height: brandLogo.height,
    };
  }

  // Prefer explicit config src, otherwise auto-detect public/brand/logo.*
  let detectedSrc = brandLogo.src;
  if (!detectedSrc) {
    const match = FLATTENED_CANDIDATES.find(fileExistsInBrandDir);
    if (match) {
      detectedSrc = `/brand/${match}`;
    }
  }

  if (detectedSrc) {
    return {
      mode: "flattened",
      src: detectedSrc,
      darkSrc: brandLogo.darkSrc,
      layers: null,
      alt: brandLogo.alt,
      width: brandLogo.width,
      height: brandLogo.height,
    };
  }

  return {
    mode: "none",
    src: null,
    darkSrc: null,
    layers: null,
    alt: brandLogo.alt,
    width: brandLogo.width,
    height: brandLogo.height,
  };
}
