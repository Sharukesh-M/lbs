"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { motionConfig } from "@/lib/motion-config";
import { useDeviceTierMotion } from "@/lib/use-device-tier";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  surface?: "buttercream" | "white" | "plum";
  children?: React.ReactNode;
}

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

/**
 * Animated responsive internal PageHero:
 * - Masked staggered entrance across desktop, tablet, and mobile
 * - Continuous JS-driven scroll-linked lift & fade (`useScroll` + `tierMV`)
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  surface = "buttercream",
  children,
}: PageHeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { tierMV } = useDeviceTierMotion();
  const isPlum = surface === "plum";
  const heroRef = React.useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scrollY = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) => {
    const endY = t === 2 ? -36 : t === 1 ? -42 : -48;
    return endY * clamp01(v);
  });

  const scrollOpacity = useTransform([scrollYProgress], ([v]: number[]) =>
    Math.max(0.2, 1 - clamp01(v) * 0.78)
  );

  return (
    <section
      ref={heroRef}
      className={cn(
        "relative overflow-x-clip border-b border-border-subtle pt-24 pb-12 sm:pt-30 sm:pb-16 lg:pt-36 lg:pb-20",
        surface === "buttercream" && "bg-buttercream-soft text-gunmetal",
        surface === "white" && "bg-white text-gunmetal",
        surface === "plum" && "bg-plum-wine text-white"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: scrollY, opacity: scrollOpacity }
          }
          className="will-change-transform"
        >
          <Breadcrumbs items={breadcrumbs} tone={isPlum ? "light" : "dark"} />
          <div className="max-w-4xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: motionConfig.easing.out }}
              className={cn(
                "font-mono text-[11px] font-normal uppercase tracking-[0.16em] sm:text-xs",
                isPlum ? "text-misty-blue" : "text-plum-wine"
              )}
            >
              {eyebrow}
            </motion.p>
            <div className="-mb-1.5 overflow-hidden pb-1.5">
              <motion.h1
                initial={
                  prefersReducedMotion ? false : { y: "105%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.62,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "mt-3 font-display text-[clamp(2.2rem,5.4vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.025em] break-words",
                  isPlum ? "text-white" : "text-gunmetal"
                )}
              >
                {title}
              </motion.h1>
            </div>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.2,
                ease: motionConfig.easing.out,
              }}
              className={cn(
                "mt-4 max-w-2xl text-[15px] leading-relaxed sm:mt-5 sm:text-lg",
                isPlum ? "text-white/85" : "text-gunmetal-muted"
              )}
            >
              {description}
            </motion.p>
            {children ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.3,
                  ease: motionConfig.easing.out,
                }}
                className="mt-7"
              >
                {children}
              </motion.div>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
