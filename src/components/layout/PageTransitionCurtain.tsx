"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Dual-panel split architectural shutter transition on internal link clicks:
 * - Left Plum Wine shutter & Right Buttercream shutter glide cleanly inward to meet at center
 * - Crisp minimalist geometric diamond mark pulses briefly without repeating a static text banner
 * - Parts smoothly outward to reveal the destination page
 * - Preserves external, hash, mailto, tel links, browser back/forward history, and `prefers-reduced-motion`
 */
export function PageTransitionCurtain({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [transitioningTo, setTransitioningTo] = React.useState<string | null>(
    null
  );
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (transitioningTo && pathname === transitioningTo) {
      const doneTimer = window.setTimeout(() => {
        setTransitioningTo(null);
      }, 130);
      return () => window.clearTimeout(doneTimer);
    }
  }, [pathname, transitioningTo]);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("http://") ||
        rawHref.startsWith("https://")
      ) {
        return;
      }

      const [nextPath] = rawHref.split("#");
      const cleanNext = nextPath || "/";
      if (cleanNext === pathname) return;

      event.preventDefault();
      if (timerRef.current) window.clearTimeout(timerRef.current);

      setTransitioningTo(cleanNext);
      timerRef.current = window.setTimeout(() => {
        router.push(rawHref);
      }, 220);

      // Fail-safe reset in case navigation aborts
      window.setTimeout(() => {
        setTransitioningTo(null);
      }, 1200);
    };

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [pathname, router, prefersReducedMotion]);

  return (
    <>
      <AnimatePresence>
        {transitioningTo && !prefersReducedMotion ? (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-55 flex overflow-hidden"
          >
            {/* Left Plum Wine Shutter */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.76, 0, 0.24, 1] }}
              className="h-full w-1/2 border-r border-violet/40 bg-plum-wine"
            />

            {/* Right Buttercream Shutter */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24, ease: [0.76, 0, 0.24, 1] }}
              className="h-full w-1/2 border-l border-plum-wine/20 bg-buttercream"
            />

            {/* Box-free Split-Ink LB Monogram framed by Architectural Corner Crop Brackets */}
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-1/2 left-1/2 z-56 flex h-36 w-52 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-40 sm:w-60"
            >
              {/* Top-left & Bottom-right architectural crop brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 h-5 w-5 border-t-2 border-l-2 border-buttercream/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 h-5 w-5 border-r-2 border-b-2 border-plum-wine/75"
              />

              {/* Split L (Buttercream on Plum left shutter) | Vertical Violet Seam | B (Plum italic on Buttercream right shutter) */}
              <div className="relative grid w-full grid-cols-2 items-center">
                <div className="flex justify-end pr-4 sm:pr-5">
                  <span className="font-display text-[4.5rem] leading-none tracking-tight text-buttercream sm:text-[5.5rem]">
                    L
                  </span>
                </div>
                <div className="flex justify-start pl-4 sm:pl-5">
                  <span className="font-display text-[4.5rem] leading-none italic text-plum-wine sm:text-[5.5rem]">
                    B
                  </span>
                </div>

                {/* Vertical central spark hairline dividing L and B */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  exit={{ scaleY: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-1/2 left-1/2 h-16 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet sm:h-20"
                />
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
      {children}
    </>
  );
}
