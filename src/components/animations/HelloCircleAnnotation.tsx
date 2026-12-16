"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface HelloCircleAnnotationProps {
  active?: boolean;
  className?: string;
}

/**
 * Editorial handwritten "Let talk" margin note inside an irregular, hand-drawn
 * Plum Wine circular ink outline with a tiny curved directional arrow.
 * - Accepts `active` so on the homepage Direct Contact section it only starts
 *   drawing after the square zoom finishes (`scrollYProgress >= 0.72`).
 */
export function HelloCircleAnnotation({
  active,
  className,
}: HelloCircleAnnotationProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const visible =
    prefersReducedMotion || (active !== undefined ? active : isInView);

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReducedMotion ? { rotate: -4, opacity: 1 } : { rotate: -8, opacity: 0 }}
      animate={
        visible
          ? {
              opacity: 1,
              rotate: prefersReducedMotion ? -4 : [-8, -2, -4],
            }
          : { rotate: -8, opacity: 0 }
      }
      transition={{
        opacity: { duration: 0.35, ease: motionConfig.easing.out },
        rotate: {
          delay: prefersReducedMotion ? 0 : 0.72,
          duration: prefersReducedMotion ? 0 : 0.7,
          ease: motionConfig.easing.out,
        },
      }}
      className={cn(
        "relative inline-flex w-[124px] items-center justify-center select-none sm:w-[152px] lg:w-[172px]",
        className
      )}
    >
      {/* Inline SVG: Imperfect organic loop + tiny curved arrow */}
      <svg
        aria-hidden="true"
        viewBox="0 0 184 114"
        fill="none"
        className="pointer-events-none block h-auto w-full overflow-visible"
      >
        {/* Hand-drawn slightly irregular circular ink loop fitted around "Let talk" */}
        <motion.path
          d="M 28 24 C 72 6, 154 9, 168 42 C 179 70, 138 90, 76 89 C 22 88, 8 64, 15 40 C 21 20, 68 12, 118 16"
          stroke="#592C46"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={440}
          initial={
            prefersReducedMotion
              ? { strokeDashoffset: 0, opacity: 1 }
              : { strokeDashoffset: 440, opacity: 0 }
          }
          animate={
            visible
              ? { strokeDashoffset: 0, opacity: 1 }
              : { strokeDashoffset: 440, opacity: 0 }
          }
          transition={{
            strokeDashoffset: {
              delay: prefersReducedMotion ? 0 : 0.25,
              duration: prefersReducedMotion ? 0 : 0.78,
              ease: motionConfig.easing.out,
            },
            opacity: {
              delay: prefersReducedMotion ? 0 : 0.25,
              duration: 0.15,
            },
          }}
        />

        {/* Tiny curved editorial arrow pointing gently toward Direct Contact card */}
        <motion.path
          d="M 114 88 C 109 98, 99 105, 87 108"
          stroke="#592C46"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={44}
          initial={
            prefersReducedMotion
              ? { strokeDashoffset: 0, opacity: 0.9 }
              : { strokeDashoffset: 44, opacity: 0 }
          }
          animate={
            visible
              ? { strokeDashoffset: 0, opacity: 0.9 }
              : { strokeDashoffset: 44, opacity: 0 }
          }
          transition={{
            strokeDashoffset: {
              delay: prefersReducedMotion ? 0 : 0.88,
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: motionConfig.easing.out,
            },
            opacity: {
              delay: prefersReducedMotion ? 0 : 0.88,
              duration: 0.15,
            },
          }}
        />
        <motion.path
          d="M 94 101 L 86 108 L 96 111"
          stroke="#592C46"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={30}
          initial={
            prefersReducedMotion
              ? { strokeDashoffset: 0, opacity: 0.9 }
              : { strokeDashoffset: 30, opacity: 0 }
          }
          animate={
            visible
              ? { strokeDashoffset: 0, opacity: 0.9 }
              : { strokeDashoffset: 30, opacity: 0 }
          }
          transition={{
            strokeDashoffset: {
              delay: prefersReducedMotion ? 0 : 1.1,
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: motionConfig.easing.out,
            },
            opacity: {
              delay: prefersReducedMotion ? 0 : 1.1,
              duration: 0.12,
            },
          }}
        />
      </svg>

      {/* Handwritten "Let talk" centered inside the loop, driven directly by shared `visible` */}
      <motion.span
        initial={
          prefersReducedMotion
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: -6 }
        }
        animate={
          visible
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: -6 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.55,
          delay: prefersReducedMotion ? 0 : 0.08,
          ease: motionConfig.easing.out,
        }}
        style={{
          fontFamily: "var(--font-greeting)",
          color: "#592C46",
        }}
        className="pointer-events-none absolute inset-x-0 top-[41%] z-10 -translate-y-1/2 text-center text-[1.75rem] leading-none tracking-wide whitespace-nowrap sm:text-[2.15rem] lg:text-[2.45rem]"
      >
        Let talk
      </motion.span>
    </motion.div>
  );
}
