"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface HandwritingRevealProps {
  text?: string;
  active?: boolean;
  className?: string;
}

/**
 * Calligraphic handwriting SVG text reveal combining a smooth left-to-right
 * pen-sweep clipPath + SVG outline trace (`stroke-dasharray`/`stroke-dashoffset`),
 * followed by a self-drawing curved underline.
 */
export function HandwritingReveal({
  text = "Break the logic crack the solution",
  active = true,
  className,
}: HandwritingRevealProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const shouldAnimate = active || prefersReducedMotion;

  return (
    <div className={cn("inline-flex max-w-full flex-col items-start select-none", className)}>
      <svg
        role="img"
        aria-label={text}
        viewBox="0 0 540 62"
        className="h-8 w-auto max-w-[calc(100vw-4.75rem)] overflow-visible sm:h-11 lg:h-12"
      >
        <motion.g
          initial={
            prefersReducedMotion
              ? { clipPath: "inset(0 0% 0 0)" }
              : { clipPath: "inset(0 100% 0 0)" }
          }
          animate={
            shouldAnimate
              ? { clipPath: "inset(0 0% 0 0)" }
              : { clipPath: "inset(0 100% 0 0)" }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 1.35,
            delay: prefersReducedMotion ? 0 : 0.05,
            ease: motionConfig.easing.out,
          }}
        >
          <motion.text
            x="4"
            y="40"
            fill="#592C46"
            stroke="#7C3AED"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={950}
            style={{
              fontFamily: "var(--font-greeting)",
              fontSize: "34px",
              fontWeight: 400,
            }}
            initial={
              prefersReducedMotion
                ? { strokeDashoffset: 0, fillOpacity: 1 }
                : { strokeDashoffset: 950, fillOpacity: 0.2 }
            }
            animate={
              shouldAnimate
                ? { strokeDashoffset: 0, fillOpacity: 1 }
                : { strokeDashoffset: 950, fillOpacity: 0.2 }
            }
            transition={{
              strokeDashoffset: {
                duration: prefersReducedMotion ? 0 : 1.4,
                delay: prefersReducedMotion ? 0 : 0.05,
                ease: motionConfig.easing.out,
              },
              fillOpacity: {
                duration: prefersReducedMotion ? 0 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.65,
                ease: motionConfig.easing.smooth,
              },
            }}
          >
            {text}
          </motion.text>
        </motion.g>

        {/* Curved calligraphic pen underline */}
        <motion.path
          d="M6 52C140 45 365 45 524 51"
          fill="none"
          stroke="#592C46"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={540}
          initial={
            prefersReducedMotion
              ? { strokeDashoffset: 0, opacity: 1 }
              : { strokeDashoffset: 540, opacity: 0 }
          }
          animate={
            shouldAnimate
              ? { strokeDashoffset: 0, opacity: 1 }
              : { strokeDashoffset: 540, opacity: 0 }
          }
          transition={{
            strokeDashoffset: {
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 1.15,
              ease: motionConfig.easing.out,
            },
            opacity: {
              duration: 0.15,
              delay: prefersReducedMotion ? 0 : 1.15,
            },
          }}
        />
      </svg>
    </div>
  );
}
