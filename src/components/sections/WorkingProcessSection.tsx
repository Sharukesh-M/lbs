"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Code, Compass, Rocket, Search } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const processSteps = [
  {
    step: "01",
    title: "Discover & Define",
    icon: Search,
    description:
      "Clarify the core problem, target users, technical scope, and realistic milestones before writing production code.",
    revealStart: 0.06,
    revealEnd: 0.22,
    desktopOffset: "lg:mt-0",
  },
  {
    step: "02",
    title: "Architect & Design",
    icon: Compass,
    description:
      "Establish clean data models, system boundaries, and minimalist 2D UI layouts optimized for accessibility and speed.",
    revealStart: 0.3,
    revealEnd: 0.46,
    desktopOffset: "lg:mt-20",
  },
  {
    step: "03",
    title: "Build & Verify",
    icon: Code,
    description:
      "Implement modular components and workflows, verifying responsiveness, edge cases, and build stability at each stage.",
    revealStart: 0.54,
    revealEnd: 0.7,
    desktopOffset: "lg:mt-0",
  },
  {
    step: "04",
    title: "Deliver & Support",
    icon: Rocket,
    description:
      "Hand over documented systems, deployment readiness, or guided academic walkthroughs with ongoing clarity.",
    revealStart: 0.76,
    revealEnd: 0.92,
    desktopOffset: "lg:mt-20",
  },
] as const;

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function rangeMap(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  if (inMax <= inMin) return outMax;
  const ratio = clamp01((v - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * ratio;
}

interface ProcessStepCardProps {
  item: (typeof processSteps)[number];
  stepsProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
}

/**
 * Each step stays subtle/hidden until the white scroll-drawing line physically reaches
 * its threshold (`item.revealStart -> item.revealEnd`), then smoothly illuminates into place.
 */
function ProcessStepCard({
  item,
  stepsProgress,
  prefersReducedMotion,
}: ProcessStepCardProps) {
  const Icon = item.icon;

  const cardOpacity = useTransform([stepsProgress], ([v]: number[]) =>
    rangeMap(v, item.revealStart, item.revealEnd, 0, 1)
  );
  const cardY = useTransform([stepsProgress], ([v]: number[]) =>
    rangeMap(v, item.revealStart, item.revealEnd, 26, 0)
  );
  const cardScale = useTransform([stepsProgress], ([v]: number[]) =>
    rangeMap(v, item.revealStart, item.revealEnd, 0.94, 1)
  );

  return (
    <motion.div
      style={
        prefersReducedMotion
          ? undefined
          : {
              opacity: cardOpacity,
              y: cardY,
              scale: cardScale,
            }
      }
      className={cn(
        "relative rounded-2xl border border-white/25 bg-plum-wine-deep/80 p-5 backdrop-blur-xs transition-colors duration-200 hover:border-white/55 sm:p-6 will-change-transform",
        item.desktopOffset
      )}
    >
      {/* Mobile vertical white spine node */}
      <span
        aria-hidden="true"
        className="absolute top-7 -left-6 h-3 w-3 rounded-full border-2 border-white bg-plum-wine shadow-xs sm:-left-7 lg:hidden"
      />

      <div className="flex items-center justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-plum-wine text-white">
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="font-mono text-xs font-semibold tracking-widest text-white/90">
          STEP {item.step}
        </span>
      </div>
      <h3 className="mt-4 font-display text-xl font-bold text-white sm:mt-5">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/85 sm:mt-2.5">
        {item.description}
      </p>
    </motion.div>
  );
}

/**
 * Working Process ("How We Work"):
 * - White scroll-drawing connector entering directly from "Our Principles"
 * - Desktop criss-cross staggered zig-zag layout connected by a continuous white SVG criss-cross line
 * - Each step appears sequentially ONLY after the scrolling white line reaches it
 * - Ends cleanly above Direct Contact (without a connecting line into CTA)
 */
export function WorkingProcessSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const entryRef = React.useRef<HTMLDivElement | null>(null);
  const stepsRef = React.useRef<HTMLDivElement | null>(null);

  // 1. White vertical drawing line after "Our Principles"
  const { scrollYProgress: entryProgress } = useScroll({
    target: entryRef,
    offset: ["start 88%", "end 45%"],
  });
  const entryLineLength = useTransform([entryProgress], ([v]: number[]) =>
    clamp01(v)
  );
  const entryNodeScale = useTransform([entryProgress], ([v]: number[]) =>
    rangeMap(v, 0.35, 0.85, 0.3, 1)
  );

  // 2. White Smooth Curve line across the 4 steps (controls step visibility too)
  const { scrollYProgress: stepsProgress } = useScroll({
    target: stepsRef,
    offset: ["start 85%", "end 68%"],
  });
  const stepsLineLength = useTransform([stepsProgress], ([v]: number[]) =>
    clamp01(v)
  );

  return (
    <section className="relative overflow-x-clip bg-plum-wine pb-16 text-white sm:pb-20 lg:pb-24">
      <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45" />

      {/* Top White Scroll-Drawing Connector emerging after "Our Principles" */}
      <div
        ref={entryRef}
        aria-hidden="true"
        className="relative flex h-24 w-full flex-col items-center justify-start bg-linear-to-b from-misty-soft/55 via-plum-wine/75 to-plum-wine sm:h-32"
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className="h-full w-24 overflow-visible"
        >
          <line
            x1="60"
            y1="0"
            x2="60"
            y2="120"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="2"
          />
          <motion.line
            x1="60"
            y1="0"
            x2="60"
            y2="120"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{
              pathLength: prefersReducedMotion ? 1 : entryLineLength,
            }}
          />
          <motion.circle
            cx="60"
            cy="64"
            r="5"
            fill="#FFFFFF"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="2"
            style={{
              scale: prefersReducedMotion ? 1 : entryNodeScale,
              transformOrigin: "60px 64px",
            }}
          />
        </svg>
      </div>

      {/* Main Process Steps */}
      <div className="relative mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow="How We Work"
            title="A structured four-step delivery process."
            description="Predictable milestones keep both commercial engineering builds and student capstone timelines on track."
            tone="light"
            align="center"
          />
        </div>

        <div ref={stepsRef} className="relative mt-10 sm:mt-14">
          {/* Desktop White Smooth Wave Curve Path connecting Steps 01 -> 02 -> 03 -> 04 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 z-0 hidden h-[210px] lg:block"
          >
            <svg
              viewBox="0 0 1200 220"
              fill="none"
              className="h-full w-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Crisp White Scroll-Drawing Curve Path (no dotted guide track) */}
              <motion.path
                d="M 150 28 C 285 28, 315 156, 450 156 C 585 156, 615 28, 750 28 C 885 28, 915 156, 1050 156"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  pathLength: prefersReducedMotion ? 1 : stepsLineLength,
                }}
              />
              {/* Step anchor circles */}
              <circle cx="150" cy="28" r="6" fill="#FFFFFF" />
              <circle cx="450" cy="156" r="6" fill="#FFFFFF" />
              <circle cx="750" cy="28" r="6" fill="#FFFFFF" />
              <circle cx="1050" cy="156" r="6" fill="#FFFFFF" />
            </svg>
          </div>

          {/* Mobile & Tablet vertical white scroll-drawing spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-5 w-1 lg:hidden"
          >
            <svg
              viewBox="0 0 8 400"
              fill="none"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <line
                x1="4"
                y1="0"
                x2="4"
                y2="400"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="2"
              />
              <motion.line
                x1="4"
                y1="0"
                x2="4"
                y2="400"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                style={{
                  pathLength: prefersReducedMotion ? 1 : stepsLineLength,
                }}
              />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-5 pl-9 sm:grid-cols-2 sm:gap-6 sm:pl-10 lg:grid-cols-4 lg:items-start lg:gap-7 lg:pl-0">
            {processSteps.map((item) => (
              <ProcessStepCard
                key={item.step}
                item={item}
                stepsProgress={stepsProgress}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
