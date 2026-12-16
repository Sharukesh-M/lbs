"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Differentiated image & illustration reveal using vertical clip-path unmasking
 * and subtle scale settling. Triggers reliably across desktop, tablet, and mobile.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: ImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0.15,
        clipPath: "inset(10% 0% 0% 0%)",
        scale: 1.055,
      }}
      whileInView={{
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
      }}
      viewport={motionConfig.viewport}
      transition={{
        duration: 0.72,
        delay,
        ease: motionConfig.easing.out,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
