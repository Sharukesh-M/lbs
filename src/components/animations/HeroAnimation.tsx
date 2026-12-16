"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { BrainCircuit, Code2, GraduationCap, Palette } from "lucide-react";
import { motionConfig } from "@/lib/motion-config";
import { LogicBreakAiPulse } from "@/components/animations/LogicBreakAiPulse";

const serviceNodes = [
  {
    code: "01",
    title: "Software & SaaS",
    detail: "Web, Mobile & Desktop",
    icon: Code2,
    surface: "bg-white/95 border-border-subtle",
    accent: "bg-electric-blue/10 text-electric-blue",
  },
  {
    code: "02",
    title: "AI & Automation",
    detail: "Agentic & Intelligent Flows",
    icon: BrainCircuit,
    surface: "bg-misty-soft/95 border-misty-blue",
    accent: "bg-violet/12 text-violet",
  },
  {
    code: "03",
    title: "Academic Builds",
    detail: "Mini, Major & Mentorship",
    icon: GraduationCap,
    surface: "bg-buttercream/95 border-border-subtle",
    accent: "bg-plum-wine text-white",
  },
  {
    code: "04",
    title: "Creative Growth",
    detail: "Video, Design & Marketing",
    icon: Palette,
    surface: "bg-white/95 border-border-subtle",
    accent: "bg-gunmetal text-white",
  },
] as const;

/**
 * Animated minimalist 2D hero visual integrating the Logic Break AI Pulse
 * network animation (`logic-break-ai-pulse.json`), moving geometric shapes,
 * and floating service pillars.
 */
export function HeroAnimation() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: motionConfig.easing.out }}
      className="relative w-full min-w-0"
    >
      {/* Subtle purple ambient glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-70 sm:-inset-4"
        style={{
          background:
            "radial-gradient(circle at 72% 24%, rgba(124, 58, 237, 0.16), rgba(37, 99, 235, 0.06) 45%, transparent 72%)",
        }}
      />

      {/* Moving geometric accent shapes (hidden on very narrow screens to prevent edge crowding) */}
      {!prefersReducedMotion ? (
        <>
          <motion.span
            aria-hidden="true"
            animate={{ y: [-4, 4, -4], rotate: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-3 right-8 z-20 hidden h-6 w-6 rounded-md border-2 border-violet/45 bg-white md:block"
          />
          <motion.span
            aria-hidden="true"
            animate={{ y: [3, -4, 3], x: [-2, 2, -2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-3 left-8 z-20 hidden h-4 w-4 rounded-full bg-electric-blue/70 md:block"
          />
        </>
      ) : null}

      <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-4 sm:rounded-3xl sm:p-7">
        {/* Top bar + AI pulse indicator */}
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-border-subtle pb-3.5 sm:mb-5 sm:pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-plum-wine" />
            <span className="h-2.5 w-2.5 rounded-full bg-electric-blue" />
            <span className="h-2.5 w-2.5 rounded-full bg-violet" />
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              {!prefersReducedMotion ? (
                <motion.span
                  animate={{ scale: [1, 1.85, 1], opacity: [0.65, 0, 0.65] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inline-flex h-full w-full rounded-full bg-violet"
                />
              ) : null}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-gunmetal-muted sm:text-[11px] sm:tracking-[0.14em]">
              Architecture Matrix
            </span>
          </div>
        </div>

        {/* Integrated Logic Break AI Pulse vector backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
        >
          <div className="h-64 w-64 sm:h-80 sm:w-80">
            <LogicBreakAiPulse />
          </div>
        </div>

        {/* Minimalist 2D 4-pillar grid */}
        <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          {serviceNodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : 0.16 + index * 0.08,
                  ease: motionConfig.easing.out,
                }}
                className={`rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet/45 ${node.surface}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${node.accent}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-gunmetal-muted">
                    {node.code}
                  </span>
                </div>
                <p className="mt-3.5 font-display text-base font-semibold text-gunmetal">
                  {node.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-gunmetal-muted">
                  {node.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom alignment strip */}
        <div className="relative z-10 mt-4 flex flex-col gap-1 rounded-2xl bg-plum-wine px-4 py-3 text-white sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.11em] text-misty-blue sm:text-[11px]">
            Businesses · Students · Institutions
          </span>
          <span className="text-xs font-medium text-white/90">
            Break the Logic. Build the Extraordinary.
          </span>
        </div>
      </div>
    </motion.div>
  );
}
