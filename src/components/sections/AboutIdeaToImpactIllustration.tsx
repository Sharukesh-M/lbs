"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

interface AboutIdeaToImpactIllustrationProps {
  className?: string;
}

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

const branches = [
  {
    id: "software",
    title: "Software & Product",
    subtitle: "Web, mobile, desktop & SaaS",
    accent: "#2563EB",
    pillBg: "bg-misty-soft/75",
    borderColor: "border-electric-blue/25",
    dotColor: "bg-electric-blue",
    revealStart: 0.3,
    revealEnd: 0.44,
    iconPath: "M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 7l-3 10",
  },
  {
    id: "ai",
    title: "AI & Automation",
    subtitle: "Agentic flows & smart systems",
    accent: "#7C3AED",
    pillBg: "bg-lavender/55",
    borderColor: "border-violet/25",
    dotColor: "bg-violet",
    revealStart: 0.4,
    revealEnd: 0.54,
    iconPath:
      "M12 4v3M12 17v3M4 12h3M17 12h3M7 7l2.2 2.2M14.8 14.8L17 17M17 7l-2.2 2.2M9.2 14.8L7 17M12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",
  },
  {
    id: "academic",
    title: "Academic Solutions",
    subtitle: "Mini, major & guided projects",
    accent: "#592C46",
    pillBg: "bg-buttercream/80",
    borderColor: "border-plum-wine/25",
    dotColor: "bg-plum-wine",
    revealStart: 0.5,
    revealEnd: 0.64,
    iconPath: "M3 10l9-5 9 5-9 5-9-5zM7 12.2v4.3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4.3",
  },
  {
    id: "creative",
    title: "Creative & Growth",
    subtitle: "Video, design & digital presence",
    accent: "#343A40",
    pillBg: "bg-white",
    borderColor: "border-border-strong",
    dotColor: "bg-gunmetal",
    revealStart: 0.6,
    revealEnd: 0.74,
    iconPath:
      "M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3zM18.5 16.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2z",
  },
] as const;

/**
 * Editorial SVG & React visual composition: "From idea to impact."
 * - Central IDEA spark branching along organic curves into Logic Break's 4 service pillars
 * - Converges at a bottom DIGITAL IMPACT endpoint
 * - Continuously scroll-linked (`useScroll` + `useTransform`) across desktop, tablet, and mobile
 */
export function AboutIdeaToImpactIllustration({
  className,
}: AboutIdeaToImpactIllustrationProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "center 52%"],
  });

  // 1. Central IDEA anchor (0.00 -> 0.25)
  const ideaScale = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0, 0.25, 0.84, 1)
  );
  const ideaOpacity = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0, 0.22, 0.25, 1)
  );

  // 2. Upper branching SVG paths (0.14 -> 0.56)
  const topBranchesLength = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.14, 0.56, 0, 1)
  );

  // 3. Branch cards reveal sequentially alongside paths
  const b0Op = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[0].revealStart, branches[0].revealEnd, 0.15, 1)
  );
  const b0Y = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[0].revealStart, branches[0].revealEnd, 14, 0)
  );

  const b1Op = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[1].revealStart, branches[1].revealEnd, 0.15, 1)
  );
  const b1Y = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[1].revealStart, branches[1].revealEnd, 14, 0)
  );

  const b2Op = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[2].revealStart, branches[2].revealEnd, 0.15, 1)
  );
  const b2Y = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[2].revealStart, branches[2].revealEnd, 14, 0)
  );

  const b3Op = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[3].revealStart, branches[3].revealEnd, 0.15, 1)
  );
  const b3Y = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, branches[3].revealStart, branches[3].revealEnd, 14, 0)
  );

  const branchMotion = [
    { opacity: b0Op, y: b0Y },
    { opacity: b1Op, y: b1Y },
    { opacity: b2Op, y: b2Y },
    { opacity: b3Op, y: b3Y },
  ] as const;

  // 4. Lower converging SVG paths (0.54 -> 0.86)
  const bottomPathsLength = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.54, 0.86, 0, 1)
  );

  // 5. Final DIGITAL IMPACT endpoint (0.76 -> 0.98)
  const impactScale = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.76, 0.98, 0.86, 1)
  );
  const impactOpacity = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.74, 0.96, 0, 1)
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-[24px] border border-border-subtle bg-linear-to-b from-buttercream-soft/90 via-white to-misty-soft/45 p-5 shadow-xs sm:p-7 lg:p-8",
        className
      )}
    >
      {/* Subtle blueprint texture */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />

      {/* Editorial Composition Header */}
      <div className="relative z-10 flex items-baseline justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-plum-wine sm:text-[11px]">
            Creative Engineering Flow
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal tracking-[-0.02em] text-gunmetal sm:text-[1.75rem]">
            From <em className="font-display italic text-plum-wine">idea</em> to
            impact.
          </h3>
        </div>
        <span className="hidden rounded-full border border-border-subtle bg-white px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-gunmetal-muted uppercase sm:inline-block">
          4 Disciplines
        </span>
      </div>

      {/* Main Cohesive Editorial Flow Canvas */}
      <div className="relative z-10 mt-6 flex flex-col items-center">
        {/* Top Central Visual Anchor: Abstract IDEA Element */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: ideaScale, opacity: ideaOpacity }
          }
          className="relative flex flex-col items-center will-change-transform"
        >
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-plum-wine/25 bg-buttercream shadow-2xs sm:h-18 sm:w-18">
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              fill="none"
              className="h-9 w-9 text-plum-wine"
            >
              <circle
                cx="24"
                cy="24"
                r="17"
                stroke="#7C3AED"
                strokeOpacity="0.28"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <circle cx="24" cy="24" r="7" stroke="#592C46" strokeWidth="1.8" />
              <path
                d="M24 9v5M24 34v5M9 24h5M34 24h5M13.4 13.4l3.5 3.5M31.1 31.1l3.5 3.5M34.6 13.4l-3.5 3.5M16.9 31.1l-3.5 3.5"
                stroke="#7C3AED"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="24" cy="24" r="2.5" fill="#592C46" />
            </svg>
            {!prefersReducedMotion ? (
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-0 rounded-full border border-violet/40"
              />
            ) : null}
          </div>
          <div className="mt-2 text-center">
            <span className="inline-block rounded-full border border-plum-wine/20 bg-white px-3 py-0.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-plum-wine uppercase">
              IDEA
            </span>
            <p className="mt-1 text-xs text-gunmetal-muted">
              Problem &amp; technical vision
            </p>
          </div>
        </motion.div>

        {/* Organic Curved SVG Branches from IDEA to 4 Disciplines (Desktop & Tablet) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 480 68"
          fill="none"
          className="hidden h-14 w-full max-w-md overflow-visible sm:block sm:h-16"
        >
          {/* Left-top branch curve */}
          <motion.path
            d="M 240 0 C 240 30, 120 22, 118 68"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? 1 : topBranchesLength }}
          />
          {/* Right-top branch curve */}
          <motion.path
            d="M 240 0 C 240 30, 360 22, 362 68"
            stroke="#7C3AED"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? 1 : topBranchesLength }}
          />
          {/* Subtle inner guide nodes */}
          <circle cx="240" cy="4" r="3.5" fill="#592C46" />
          <circle cx="118" cy="64" r="3" fill="#2563EB" />
          <circle cx="362" cy="64" r="3" fill="#7C3AED" />
        </svg>

        {/* Mobile compact vertical connecting stem */}
        <svg
          aria-hidden="true"
          viewBox="0 0 40 32"
          fill="none"
          className="my-1 h-7 w-8 sm:hidden"
        >
          <motion.path
            d="M 20 0 C 20 12, 20 20, 20 32"
            stroke="#592C46"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? 1 : topBranchesLength }}
          />
          <circle cx="20" cy="16" r="2.5" fill="#7C3AED" />
        </svg>

        {/* Four Connected Service Branches (Compact 1-col vertical on narrow mobile, 2x2 balanced grid on sm+) */}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {branches.map((branch, idx) => (
            <motion.div
              key={branch.id}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: branchMotion[idx].opacity,
                      y: branchMotion[idx].y,
                    }
              }
              className={cn(
                "relative flex items-start gap-3 rounded-2xl border p-3.5 transition-colors duration-200 will-change-transform sm:p-4",
                branch.pillBg,
                branch.borderColor
              )}
            >
              {/* Small pulsing connector node */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-1.5 right-4 h-2.5 w-2.5 rounded-full ring-4 ring-white",
                  branch.dotColor,
                  !prefersReducedMotion && "motion-safe:animate-pulse"
                )}
              />

              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-white shadow-2xs">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4.5 w-4.5"
                >
                  <path
                    d={branch.iconPath}
                    stroke={branch.accent}
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <div className="min-w-0">
                <h4 className="font-display text-lg font-normal leading-tight text-gunmetal">
                  {branch.title}
                </h4>
                <p className="mt-0.5 text-xs leading-snug text-gunmetal-muted">
                  {branch.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Organic Converging Curves down into DIGITAL IMPACT (Desktop & Tablet) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 480 64"
          fill="none"
          className="hidden h-14 w-full max-w-md overflow-visible sm:block sm:h-16"
        >
          <motion.path
            d="M 118 0 C 118 42, 240 34, 240 64"
            stroke="#592C46"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? 1 : bottomPathsLength }}
          />
          <motion.path
            d="M 362 0 C 362 42, 240 34, 240 64"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? 1 : bottomPathsLength }}
          />
          <circle cx="118" cy="4" r="3" fill="#592C46" />
          <circle cx="362" cy="4" r="3" fill="#343A40" />
          <circle cx="240" cy="60" r="3.5" fill="#2563EB" />
        </svg>

        {/* Mobile converging stem */}
        <svg
          aria-hidden="true"
          viewBox="0 0 40 32"
          fill="none"
          className="my-1 h-7 w-8 sm:hidden"
        >
          <motion.path
            d="M 20 0 C 20 12, 20 20, 20 32"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ pathLength: prefersReducedMotion ? 1 : bottomPathsLength }}
          />
          <circle cx="20" cy="30" r="2.5" fill="#2563EB" />
        </svg>

        {/* Final Endpoint: DIGITAL IMPACT */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: impactScale, opacity: impactOpacity }
          }
          className="flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-electric-blue/25 bg-white px-4 py-3 shadow-2xs will-change-transform"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electric-blue/10 text-electric-blue">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4.5 w-4.5"
              >
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" />
                <circle cx="12" cy="12" r="3.5" fill="currentColor" />
              </svg>
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-electric-blue">
                DIGITAL IMPACT
              </p>
              <p className="text-xs font-medium text-gunmetal">
                Dependable systems built to scale
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-electric-blue"
          />
        </motion.div>
      </div>
    </div>
  );
}
