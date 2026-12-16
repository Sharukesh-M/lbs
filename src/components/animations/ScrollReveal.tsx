"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Viewport-triggered reveal using transform and opacity only.
 * Respects `prefers-reduced-motion` automatically.
 */
export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 18,
  className,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionConfig.viewport}
      transition={{
        duration: motionConfig.durations.normal,
        delay,
        ease: motionConfig.easing.out,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
