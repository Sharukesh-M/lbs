"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

interface MotionFadeProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Minimal, accessible entrance wrapper using Motion for React.
 * Automatically disables transform motion when the user prefers reduced motion.
 */
export function MotionFade({ children, delay = 0, className }: MotionFadeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
