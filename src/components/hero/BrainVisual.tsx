"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Bot, Code2, GraduationCap, Sparkles } from "lucide-react";
import { motionConfig } from "@/lib/motion-config";
import { useDeviceTierMotion } from "@/lib/use-device-tier";
import { LogicBreakAiPulse } from "@/components/animations/LogicBreakAiPulse";
import { cn } from "@/lib/utils";

interface BrainVisualProps {
  active?: boolean;
  scrollProgress?: MotionValue<number>;
  className?: string;
}

const ORBIT_NODES = [
  {
    id: "software",
    label: "Software",
    icon: Code2,
    posClass: "top-2 left-1/2 -translate-x-1/2",
    tone: "text-electric-blue border-electric-blue/25 bg-white",
    delay: 0,
  },
  {
    id: "ai",
    label: "AI Systems",
    icon: Bot,
    posClass: "right-0 top-1/2 -translate-y-1/2",
    tone: "text-violet border-violet/25 bg-white",
    delay: 0.45,
  },
  {
    id: "academic",
    label: "Academic",
    icon: GraduationCap,
    posClass: "bottom-2 left-1/2 -translate-x-1/2",
    tone: "text-plum-wine border-plum-wine/25 bg-white",
    delay: 0.9,
  },
  {
    id: "growth",
    label: "Creative",
    icon: Sparkles,
    posClass: "left-0 top-1/2 -translate-y-1/2",
    tone: "text-gunmetal border-border-strong bg-white",
    delay: 1.35,
  },
] as const;

const NEURAL_PARTICLES = [
  { id: "p1", x: "18%", y: "22%", size: 5, delay: 0, duration: 3.6, color: "#7C3AED" },
  { id: "p2", x: "82%", y: "20%", size: 5, delay: 0.6, duration: 4.1, color: "#592C46" },
  { id: "p3", x: "84%", y: "74%", size: 5, delay: 1.1, duration: 3.9, color: "#2563EB" },
  { id: "p4", x: "16%", y: "76%", size: 4, delay: 1.5, duration: 4.3, color: "#7C3AED" },
] as const;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function lerpStops(v: number, stops: readonly [number, number, number]): number {
  const clamped = Math.max(0, Math.min(1, v));
  if (clamped <= 0.45) {
    return lerp(stops[0], stops[1], clamped / 0.45);
  }
  return lerp(stops[1], stops[2], (clamped - 0.45) / 0.55);
}

/**
 * Minimalist 2D Hero Orbital Composition (replaces the lightbulb/idea clip-art):
 * - Concentric geometric rings, LogicBreakAiPulse vector core, and 4 service pillar nodes
 * - Driven continuously by scroll progress across Desktop, Tablet, and Mobile
 *   using stable multi-input `useTransform` values.
 */
export function BrainVisual({
  active = true,
  scrollProgress,
  className,
}: BrainVisualProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { tier, tierMV } = useDeviceTierMotion();
  const fallbackProgress = useMotionValue(0);
  const progress = scrollProgress ?? fallbackProgress;

  const scrollY = useTransform([progress, tierMV], ([v, t]: number[]) => {
    const endY = t === 2 ? -40 : t === 1 ? -54 : -68;
    return lerp(0, endY, v);
  });

  const scrollScale = useTransform([progress, tierMV], ([v, t]: number[]) => {
    if (t === 2) return lerpStops(v, [1, 1.05, 1.01]);
    if (t === 1) return lerpStops(v, [0.96, 1.07, 0.98]);
    return lerpStops(v, [0.94, 1.08, 0.96]);
  });

  const scrollRotate = useTransform([progress, tierMV], ([v, t]: number[]) => {
    if (t === 2) return lerp(0, 5, v);
    if (t === 1) return lerp(-3, 5, v);
    return lerp(-4, 7, v);
  });

  const orbitScrollRotate = useTransform([progress, tierMV], ([v, t]: number[]) => {
    const endDeg = t === 2 ? 90 : t === 1 ? 120 : 145;
    return lerp(0, endDeg, v);
  });

  const neuralGlowOpacity = useTransform([progress], ([v]: number[]) =>
    lerpStops(v, [0.5, 1, 0.45])
  );

  const neuralGlowScale = useTransform([progress], ([v]: number[]) =>
    lerpStops(v, [0.88, 1.2, 0.92])
  );

  const scrollOpacity = useTransform([progress], ([v]: number[]) => {
    if (v <= 0.85) return lerp(1, 0.95, v / 0.85);
    return lerp(0.95, 0.42, (v - 0.85) / 0.15);
  });

  const particleCount = tier === "desktop" ? 4 : tier === "tablet" ? 3 : 2;
  const visibleParticles = NEURAL_PARTICLES.slice(0, particleCount);

  return (
    <motion.div
      style={
        prefersReducedMotion
          ? undefined
          : {
              y: scrollY,
              scale: scrollScale,
              rotate: scrollRotate,
              opacity: scrollOpacity,
            }
      }
      className={cn(
        "relative flex items-center justify-center select-none will-change-transform",
        className
      )}
    >
      <motion.div
        initial={
          prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 14 }
        }
        animate={
          active
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.94, y: 14 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.7,
          delay: prefersReducedMotion ? 0 : 0.18,
          ease: motionConfig.easing.out,
        }}
        className="relative flex aspect-square w-full max-w-[270px] items-center justify-center sm:max-w-[340px] lg:max-w-[390px]"
      >
        {/* Scroll-linked purple & lavender radial aura */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? {
                  background:
                    "radial-gradient(circle, rgba(124, 58, 237, 0.2) 0%, rgba(237, 231, 255, 0.65) 48%, transparent 74%)",
                }
              : {
                  opacity: neuralGlowOpacity,
                  scale: neuralGlowScale,
                  background:
                    "radial-gradient(circle, rgba(124, 58, 237, 0.24) 0%, rgba(237, 231, 255, 0.68) 48%, transparent 74%)",
                }
          }
          className="pointer-events-none absolute inset-3 rounded-full will-change-transform"
        />

        {/* Scroll-driven purple orbital ring */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion ? undefined : { rotate: orbitScrollRotate }
          }
          className="pointer-events-none absolute inset-3 flex items-center justify-center will-change-transform"
        >
          <motion.svg
            viewBox="0 0 320 320"
            className="h-full w-full"
            animate={
              prefersReducedMotion || !active ? undefined : { rotate: 360 }
            }
            transition={{
              duration: tier === "desktop" ? 28 : tier === "tablet" ? 32 : 38,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <circle
              cx="160"
              cy="160"
              r="146"
              fill="none"
              stroke="#592C46"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="8 10 38 12"
            />
            <circle
              cx="160"
              cy="160"
              r="112"
              fill="none"
              stroke="#7C3AED"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="48 16"
            />
            <circle cx="160" cy="14" r="4" fill="#7C3AED" fillOpacity="0.85" />
            <circle cx="160" cy="306" r="3.5" fill="#2563EB" fillOpacity="0.8" />
          </motion.svg>
        </motion.div>

        {/* Concentric neural pulse core */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 flex items-center justify-center opacity-55"
        >
          <LogicBreakAiPulse />
        </div>

        {/* Minimalist sculptural center square + monogram */}
        <motion.div
          animate={
            prefersReducedMotion || !active
              ? undefined
              : { y: [0, tier === "mobile" ? -3 : -5, 0] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-plum-wine/20 bg-white/95 shadow-sm backdrop-blur-xs sm:h-28 sm:w-28 lg:h-32 lg:w-32"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet sm:text-[10px]">
            LBS · Studio
          </span>
          <span className="mt-1 font-display text-2xl leading-none text-plum-wine sm:text-3xl">
            Logic Break
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-gunmetal-muted">
            Solutions
          </span>
        </motion.div>

        {/* Four orbiting service pillar nodes */}
        {ORBIT_NODES.map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.id}
              animate={
                prefersReducedMotion || !active
                  ? undefined
                  : { y: [0, tier === "mobile" ? -3 : -5, 0] }
              }
              transition={{
                duration: 3.8,
                delay: node.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={cn(
                "absolute z-20 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 shadow-xs sm:px-3 sm:py-1.5",
                node.posClass,
                node.tone
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-gunmetal sm:text-[11px]">
                {node.label}
              </span>
            </motion.div>
          );
        })}

        {/* Tiered purple neural particles */}
        {!prefersReducedMotion && active
          ? visibleParticles.map((particle) => (
              <motion.span
                key={particle.id}
                aria-hidden="true"
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                }}
                animate={{
                  y: [0, tier === "mobile" ? -5 : -8, 0],
                  opacity: [0.35, 0.85, 0.35],
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute rounded-full"
              />
            ))
          : null}
      </motion.div>
    </motion.div>
  );
}
