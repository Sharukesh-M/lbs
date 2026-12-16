"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

interface PaperEffectContextValue {
  isWebGPUSupported: boolean;
  isShaderEnabled: boolean;
  isReducedMotion: boolean;
}

const PaperEffectContext = React.createContext<PaperEffectContextValue>({
  isWebGPUSupported: false,
  isShaderEnabled: false,
  isReducedMotion: false,
});

interface NavigatorWithGpu extends Navigator {
  gpu?: {
    requestAdapter: () => Promise<unknown | null>;
  };
}

/**
 * Safely detects WebGPU capability on the client without blocking SSR or paint.
 * Automatically disables heavy GPU shaders on narrow mobile screens (< 768px)
 * or when `prefers-reduced-motion` is enabled, preserving graceful CSS fallbacks.
 */
export function PaperEffectProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isWebGPUSupported, setIsWebGPUSupported] = React.useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;

    const updateViewport = () => {
      setIsDesktopViewport(window.innerWidth >= 768);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });

    async function checkGpu() {
      try {
        const nav = navigator as NavigatorWithGpu;
        if (!nav.gpu) return;
        const adapter = await nav.gpu.requestAdapter();
        if (!cancelled && adapter) {
          setIsWebGPUSupported(true);
        }
      } catch {
        if (!cancelled) setIsWebGPUSupported(false);
      }
    }
    void checkGpu();

    return () => {
      cancelled = true;
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  const value = React.useMemo<PaperEffectContextValue>(
    () => ({
      isWebGPUSupported,
      isShaderEnabled:
        isWebGPUSupported && isDesktopViewport && !prefersReducedMotion,
      isReducedMotion: prefersReducedMotion,
    }),
    [isWebGPUSupported, isDesktopViewport, prefersReducedMotion]
  );

  return (
    <PaperEffectContext.Provider value={value}>
      {children}
    </PaperEffectContext.Provider>
  );
}

export function usePaperEffects() {
  return React.useContext(PaperEffectContext);
}
