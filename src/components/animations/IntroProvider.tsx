"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import type { ResolvedBrandLogo } from "@/lib/brand-assets";
import { BrandIntro } from "@/components/animations/BrandIntro";

interface IntroProviderProps {
  logo: ResolvedBrandLogo;
  children: React.ReactNode;
}

const INTRO_CHANGE_EVENT = "lbs-intro-state-change";

/**
 * In-memory lifecycle flag:
 * - Resets to false on every full browser page load or refresh (`/`),
 *   so the loading animation always plays when opening or refreshing the homepage.
 * - Stays true across internal Next.js SPA navigations so visiting `/about` -> `/`
 *   does not replay the loading curtain mid-session.
 */
let introCompletedInSpa = false;

function subscribeToIntroState(callback: () => void) {
  window.addEventListener(INTRO_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener(INTRO_CHANGE_EVENT, callback);
  };
}

function getClientIntroPending(): boolean {
  try {
    if (introCompletedInSpa) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function getServerIntroPending(): boolean {
  return false;
}

/**
 * Plays the warm-paper brand loading curtain on homepage load & refresh (`/`).
 * Immediately bypasses for `prefers-reduced-motion` and internal SPA route changes.
 */
export function IntroProvider({ logo, children }: IntroProviderProps) {
  const pathname = usePathname();
  const isIntroPending = React.useSyncExternalStore(
    subscribeToIntroState,
    getClientIntroPending,
    getServerIntroPending
  );

  const visible = pathname === "/" && isIntroPending;

  const handleComplete = React.useCallback(() => {
    introCompletedInSpa = true;
    document.documentElement.dataset.lbsIntro = "done";
    window.dispatchEvent(new Event(INTRO_CHANGE_EVENT));
  }, []);

  React.useEffect(() => {
    if (visible) {
      document.documentElement.dataset.lbsIntro = "active";
      return;
    }

    if (pathname !== "/") {
      introCompletedInSpa = true;
    }

    document.documentElement.dataset.lbsIntro = "done";
  }, [visible, pathname]);

  return (
    <>
      <BrandIntro logo={logo} visible={visible} onComplete={handleComplete} />
      {children}
    </>
  );
}
