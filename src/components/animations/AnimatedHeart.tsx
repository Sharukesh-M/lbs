"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface AnimatedHeartProps {
  active?: boolean;
  className?: string;
}

/**
 * Delicate hand-drawn outlined purple heart SVG.
 * Draws outline via `stroke-dasharray` & `stroke-dashoffset`, then performs
 * a gentle double-beat heartbeat pulse and subtle hover response.
 */
export function AnimatedHeart({
  active = true,
  className,
}: AnimatedHeartProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = active || prefersReducedMotion;

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { scale: 1, y: 0 }}
      animate={
        shouldAnimate && !prefersReducedMotion
          ? {
              scale: [1, 1.18, 1, 1.12, 1],
              y: [0, -2.5, 0, -1.5, 0],
            }
          : { scale: 1, y: 0 }
      }
      whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              scale: {
                delay: 2.25,
                duration: 1.1,
                ease: "easeInOut",
              },
              y: {
                delay: 2.25,
                duration: 1.1,
                ease: "easeInOut",
              },
            }
      }
      className={cn(
        "inline-flex shrink-0 items-center justify-center text-[#7C3AED]",
        className
      )}
    >
      <svg viewBox="0 0 36 34" fill="none" className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8">
        <motion.path
          d="M18 30.2C18 30.2 5.2 21.8 3.6 12.9C2.5 6.8 7.5 3.1 12.6 4.1C15.5 4.7 17.3 6.9 18 8.9C18.7 6.9 20.5 4.7 23.4 4.1C28.5 3.1 33.5 6.8 32.4 12.9C30.8 21.8 18 30.2 18 30.2Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={100}
          initial={
            prefersReducedMotion
              ? { strokeDashoffset: 0, opacity: 1 }
              : { strokeDashoffset: 100, opacity: 0 }
          }
          animate={
            shouldAnimate ? { strokeDashoffset: 0, opacity: 1 } : undefined
          }
          transition={{
            strokeDashoffset: {
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 1.65,
              ease: motionConfig.easing.out,
            },
            opacity: {
              duration: 0.15,
              delay: prefersReducedMotion ? 0 : 1.65,
            },
          }}
        />
      </svg>
    </motion.div>
  );
}
