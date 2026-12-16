/**
 * Centralized animation timings, easing curves, and mobile-safe viewport defaults
 * for all Motion for React (`motion/react`) components across Logic Break Solutions.
 */

export const motionConfig = {
  durations: {
    fast: 0.24,
    normal: 0.45,
    slow: 0.65,
    lineDraw: 0.85,
  },
  easing: {
    out: [0.22, 1, 0.36, 1] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
  },
  /**
   * Low threshold (`0.04`) ensures viewport-triggered reveals fire reliably
   * even on tall multi-card containers on short mobile screens (320px–600px).
   */
  viewport: {
    once: true,
    amount: "some",
  } as const,
  stagger: {
    children: 0.07,
    delayChildren: 0.03,
  },
} as const;

export const revealUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionConfig.durations.normal,
      ease: motionConfig.easing.out,
    },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: motionConfig.stagger.children,
      delayChildren: motionConfig.stagger.delayChildren,
    },
  },
};
