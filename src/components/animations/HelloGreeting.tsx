"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { HandwritingReveal } from "@/components/animations/HandwritingReveal";
import { AnimatedHeart } from "@/components/animations/AnimatedHeart";
import { cn } from "@/lib/utils";

interface HelloGreetingProps {
  className?: string;
}

function subscribeIntroDone(callback: () => void) {
  window.addEventListener("lbs-intro-state-change", callback);
  return () => window.removeEventListener("lbs-intro-state-change", callback);
}

function getIntroIsDoneSnapshot(): boolean {
  try {
    const state = document.documentElement.dataset.lbsIntro;
    return state !== "pending" && state !== "active";
  } catch {
    return true;
  }
}

function getServerIntroDone(): boolean {
  return true;
}

/**
 * Coordinated brand calligraphy signature combining <HandwritingReveal />
 * ("Break the logic crack the solution") and <AnimatedHeart />.
 * Waits for <BrandIntro /> completion on homepage load/refresh so the writing
 * sequence always starts cleanly from the beginning.
 */
export function HelloGreeting({ className }: HelloGreetingProps) {
  const prefersReducedMotion = useReducedMotion();
  const introDone = React.useSyncExternalStore(
    subscribeIntroDone,
    getIntroIsDoneSnapshot,
    getServerIntroDone
  );

  const active = Boolean(introDone || prefersReducedMotion);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
      animate={active ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.3, ease: motionConfig.easing.out }}
      className={cn(
        "inline-flex max-w-full items-center gap-1 select-none sm:gap-2",
        className
      )}
    >
      <HandwritingReveal
        text="Break the logic crack the solution"
        active={active}
      />
      <AnimatedHeart active={active} className="-mt-1 shrink-0" />
    </motion.div>
  );
}
