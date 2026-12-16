"use client";

import * as React from "react";
import { useMotionValue, type MotionValue } from "motion/react";

export type DeviceTier = "mobile" | "tablet" | "desktop";

/** Numeric codes: 0 = mobile (<768), 1 = tablet (768–1023), 2 = desktop (>=1024) */
export function deviceTierToCode(tier: DeviceTier): 0 | 1 | 2 {
  if (tier === "mobile") return 0;
  if (tier === "tablet") return 1;
  return 2;
}

function getDeviceTierSnapshot(): DeviceTier {
  if (typeof window === "undefined") {
    return "desktop";
  }
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function getServerDeviceTierSnapshot(): DeviceTier {
  return "desktop";
}

function subscribeResize(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

/**
 * React 19-safe viewport tier hook ("mobile" | "tablet" | "desktop")
 * using useSyncExternalStore without cascading useEffect setState.
 */
export function useDeviceTier(): DeviceTier {
  return React.useSyncExternalStore(
    subscribeResize,
    getDeviceTierSnapshot,
    getServerDeviceTierSnapshot
  );
}

/**
 * Returns the current DeviceTier together with a stable MotionValue<number>
 * (0 = mobile, 1 = tablet, 2 = desktop) so `useTransform([scrollProgress, tierMV], ...)`
 * recalculates deterministically without swapping MotionValue references after hydration.
 */
export function useDeviceTierMotion(): {
  tier: DeviceTier;
  tierMV: MotionValue<number>;
} {
  const tier = useDeviceTier();
  const code = deviceTierToCode(tier);
  const tierMV = useMotionValue<number>(code);

  React.useLayoutEffect(() => {
    tierMV.set(code);
  }, [code, tierMV]);

  return { tier, tierMV };
}
