"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ResolvedBrandLogo } from "@/lib/brand-assets";
import { introConfig } from "@/lib/intro-config";

interface BrandIntroProps {
  logo: ResolvedBrandLogo;
  visible: boolean;
  onComplete: () => void;
}

/**
 * Medium-paced (~2.6s) Handwritten + Hand-Drawn SVG Brand Intro:
 * 1. Irregular hand-drawn Plum Wine & Violet SVG ink loop draws around the center
 * 2. Handwritten Allura script flourish ("Break the logic,") writes smoothly via clip & ink trace
 * 3. Crisp Instrument Serif "Logic Break Solutions" display typography + official tagline reveal cleanly
 * 4. Smooth silk upward curtain lift into the homepage Hero
 */
export function BrandIntro({ logo, visible, onComplete }: BrandIntroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [liftingStage, setLiftingStage] = React.useState(false);
  const completedRef = React.useRef(false);

  const finishIntro = React.useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setLiftingStage(true);
    window.setTimeout(() => {
      onComplete();
    }, 680);
  }, [onComplete]);

  React.useEffect(() => {
    if (!visible) return;
    completedRef.current = false;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Lock background page scroll while loading curtain is active
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    window.scrollTo(0, 0);

    const tLift = window.setTimeout(
      finishIntro,
      introConfig.timings.stageLiftMs
    );
    const tSafety = window.setTimeout(
      finishIntro,
      introConfig.timings.safetyTimeoutMs
    );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.touchAction = prevTouchAction;
      window.clearTimeout(tLift);
      window.clearTimeout(tSafety);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, prefersReducedMotion, finishIntro, onComplete]);

  // True sub-pixel elliptical curve anchored at top center (50%, 0%) that closes smoothly from bottom -> top
  const CURVE_OPEN_CLIP = "ellipse(150% 150% at 50% 0%)";
  const CURVE_CLOSED_CLIP = "ellipse(95% 0% at 50% 0%)";

  return (
    <AnimatePresence>
      {visible && !prefersReducedMotion ? (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Logic Break Solutions brand introduction"
          initial={{ clipPath: CURVE_OPEN_CLIP, opacity: 1 }}
          animate={
            liftingStage
              ? {
                  clipPath: CURVE_CLOSED_CLIP,
                  opacity: 1,
                }
              : { clipPath: CURVE_OPEN_CLIP, opacity: 1 }
          }
          transition={{
            duration: introConfig.timings.stageLiftDurationSec,
            ease: introConfig.easing.curtain,
          }}
          className={`fixed inset-0 z-60 flex items-center justify-center overflow-hidden bg-linear-to-b from-[#FAF4EC] via-[#F5EBDD] to-[#EBF3F8] px-4 select-none will-change-[clip-path] sm:px-6 ${
            liftingStage ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Delicate curved Plum-Violet sweeping arch accent rising bottom-to-top */}
          {liftingStage ? (
            <motion.div
              aria-hidden="true"
              initial={{ y: "0%", opacity: 0.9 }}
              animate={{ y: "-105%", opacity: 0.9 }}
              transition={{
                duration: introConfig.timings.stageLiftDurationSec,
                ease: introConfig.easing.curtain,
              }}
              className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-20"
            >
              <svg
                viewBox="0 0 1200 80"
                fill="none"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
              >
                <path
                  d="M 0 0 Q 600 80 1200 0"
                  stroke="#592C46"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </motion.div>
          ) : null}
          {/* Blueprint paper texture + bottom Plum/Violet edge during upward reveal */}
          <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-[3px] bg-linear-to-r from-plum-wine via-violet to-misty-blue" />

          {/* Subtle ambient radial paper glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.75, scale: 1.04 }}
            transition={{ duration: 1.2, ease: introConfig.easing.precision }}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full sm:h-[460px] sm:w-[460px]"
            style={{
              background:
                "radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, rgba(201, 220, 232, 0.45) 45%, transparent 72%)",
            }}
          />

          {/* Centered Hand-Drawn SVG Loop + Allura Script + Crisp Display Typography */}
          <div className="relative z-10 flex w-full max-w-[460px] flex-col items-center justify-center px-6 py-12 text-center sm:max-w-[540px] sm:px-10 sm:py-14">
            {/* Organic Hand-Drawn SVG Oval Loop & Secondary Violet Accent Arc */}
            <svg
              aria-hidden="true"
              viewBox="0 0 540 280"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              {/* Primary imperfect fountain-pen Plum Wine loop */}
              <motion.path
                d="M 88 42 C 185 10, 415 12, 492 78 C 542 122, 514 218, 412 246 C 282 278, 86 268, 34 198 C -10 138, 28 58, 132 32 C 194 17, 290 18, 346 26"
                stroke="#592C46"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                strokeDasharray={1480}
                initial={{ strokeDashoffset: 1480, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{
                  strokeDashoffset: {
                    duration: 1.25,
                    ease: introConfig.easing.precision,
                  },
                  opacity: { duration: 0.2 },
                }}
              />

              {/* Delicate secondary Violet sketch accent along lower curve */}
              <motion.path
                d="M 135 256 C 245 274, 378 264, 466 218"
                stroke="#7C3AED"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                strokeDasharray={420}
                initial={{ strokeDashoffset: 420, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.65 }}
                transition={{
                  strokeDashoffset: {
                    delay: 0.52,
                    duration: 0.78,
                    ease: introConfig.easing.precision,
                  },
                  opacity: { delay: 0.52, duration: 0.2 },
                }}
              />
            </svg>

            {/* Handwritten Allura script flourish at top of centerpiece */}
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.22,
                duration: 0.62,
                ease: introConfig.easing.precision,
              }}
              style={{
                fontFamily: "var(--font-greeting)",
                color: "#592C46",
              }}
              className="mb-1 text-[clamp(1.7rem,6vw,2.45rem)] leading-none tracking-wide"
            >
              {introConfig.editorialCopy.scriptLead}
            </motion.p>

            {/* Main Focal Point: Crisp "Logic Break Solutions" Display Typography (or image logo if set) */}
            {logo.src ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  delay: 0.55,
                  duration: 0.6,
                  ease: introConfig.easing.precision,
                }}
                className="my-2"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  priority
                  className="h-12 w-auto object-contain sm:h-16"
                />
              </motion.div>
            ) : (
              <div className="overflow-hidden py-1">
                <motion.h1
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.52,
                    duration: 0.62,
                    ease: introConfig.easing.precision,
                  }}
                  className="font-display text-[clamp(2.15rem,8.4vw,3.9rem)] font-normal leading-[1.02] tracking-[-0.025em] text-gunmetal"
                >
                  {introConfig.editorialCopy.displayFirst}{" "}
                  <em className="font-display italic text-plum-wine">
                    {introConfig.editorialCopy.displaySecond}
                  </em>
                </motion.h1>
              </div>
            )}

            {/* Self-drawing horizontal curved ink line beneath company name */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 16"
              fill="none"
              className="mt-2 h-3.5 w-44 overflow-visible sm:w-56"
            >
              <motion.path
                d="M 4 10 C 80 3, 180 3, 256 10"
                stroke="#592C46"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={280}
                initial={{ strokeDashoffset: 280, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                transition={{
                  strokeDashoffset: {
                    delay: 0.88,
                    duration: 0.6,
                    ease: introConfig.easing.precision,
                  },
                  opacity: { delay: 0.88, duration: 0.15 },
                }}
              />
            </svg>

            {/* Official Tagline + Subtle Outlined Violet Heart */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.12,
                duration: 0.52,
                ease: introConfig.easing.precision,
              }}
              className="mt-3 flex flex-wrap items-center justify-center gap-2"
            >
              <p className="font-sans text-xs font-medium tracking-[0.06em] text-gunmetal-muted sm:text-sm">
                {introConfig.tagline}
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 22"
                fill="none"
                className="h-4 w-4 shrink-0 text-violet"
              >
                <motion.path
                  d="M12 19.6C12 19.6 3.5 14.1 2.4 8.2C1.7 4.2 5 1.8 8.4 2.5C10.3 2.9 11.5 4.3 12 5.6C12.5 4.3 13.7 2.9 15.6 2.5C19 1.8 22.3 4.2 21.6 8.2C20.5 14.1 12 19.6 12 19.6Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={70}
                  initial={{ strokeDashoffset: 70, opacity: 0 }}
                  animate={{ strokeDashoffset: 0, opacity: 1 }}
                  transition={{
                    strokeDashoffset: {
                      delay: 1.32,
                      duration: 0.5,
                      ease: introConfig.easing.precision,
                    },
                    opacity: { delay: 1.32, duration: 0.15 },
                  }}
                />
              </svg>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={finishIntro}
            className="fixed right-4 bottom-4 z-50 inline-flex min-h-9 items-center rounded-full border border-border-strong bg-white/95 px-4 py-1.5 font-sans text-xs font-medium text-gunmetal shadow-xs transition-colors hover:bg-white cursor-pointer sm:right-8 sm:bottom-8"
          >
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
