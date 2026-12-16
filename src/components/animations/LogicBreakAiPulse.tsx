"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface LogicBreakAiPulseProps {
  className?: string;
}

const networkConnectors = [
  { id: "tl", x: 375, y: 245, rotate: -143.75 },
  { id: "tr", x: 525, y: 245, rotate: -36.25 },
  { id: "bl", x: 375, y: 355, rotate: 143.75 },
  { id: "br", x: 525, y: 355, rotate: 36.25 },
] as const;

/**
 * Direct Motion for React integration of the vector geometry, colors, and
 * keyframe timings defined in `public/animations/logic-break-ai-pulse.json`
 * (`Logic Break AI Pulse`: 900x600 canvas, 2s pulse cycle).
 */
export function LogicBreakAiPulse({ className }: LogicBreakAiPulseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="150 60 600 480"
      fill="none"
      className={cn("h-full w-full", className)}
    >
      {/* Network connector beams (#5933EB at 65% opacity) */}
      <g opacity={0.65}>
        {networkConnectors.map((conn) => (
          <g
            key={conn.id}
            transform={`translate(${conn.x} ${conn.y}) rotate(${conn.rotate})`}
          >
            <rect
              x={-93}
              y={-2.5}
              width={186}
              height={5}
              rx={3}
              fill="#5933EB"
            />
          </g>
        ))}
      </g>

      {/* Outer AI pulse (#7C3AED) — 0.85 -> 1.15 -> 0.85 */}
      <motion.circle
        cx={450}
        cy={300}
        r={125}
        stroke="#7C3AED"
        strokeWidth={3}
        initial={{ scale: 0.85, opacity: 0.85 }}
        animate={
          prefersReducedMotion
            ? { scale: 1, opacity: 0.55 }
            : {
                scale: [0.85, 1.15, 0.85],
                opacity: [0.85, 0.35, 0.85],
              }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: [0.42, 0, 0.58, 1],
        }}
        style={{ transformOrigin: "450px 300px" }}
      />

      {/* Middle AI pulse (#592C46 Plum Wine) */}
      <motion.circle
        cx={450}
        cy={300}
        r={82}
        stroke="#592C46"
        strokeWidth={3}
        initial={{ scale: 1, opacity: 0.7 }}
        animate={
          prefersReducedMotion
            ? { scale: 1, opacity: 0.55 }
            : {
                scale: [1, 0.9, 1],
                opacity: [0.7, 0.9, 0.7],
              }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: [0.42, 0, 0.58, 1],
        }}
        style={{ transformOrigin: "450px 300px" }}
      />

      {/* Core (#592CFF) */}
      <motion.circle
        cx={450}
        cy={300}
        r={38}
        stroke="#592CFF"
        strokeWidth={4}
        fill="#EDE7FF"
        fillOpacity={0.35}
        animate={
          prefersReducedMotion
            ? { scale: 1 }
            : { scale: [0.96, 1.06, 0.96] }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: [0.42, 0, 0.58, 1],
        }}
        style={{ transformOrigin: "450px 300px" }}
      />
    </svg>
  );
}
