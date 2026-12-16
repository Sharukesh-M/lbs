"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motionConfig } from "@/lib/motion-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

interface PrincipleCardItem {
  number: string;
  tag: string;
  title: string;
  statement: string;
  detail: string;
  rotate: number;
}

const principles: PrincipleCardItem[] = [
  {
    number: "01",
    tag: "Architecture",
    title: "Minimalist, Purpose-Built Systems",
    statement:
      "We avoid bloated templates and unnecessary complexity. Every interface and backend service stays readable, fast, and straightforward to extend.",
    detail: "Clean TypeScript · Modular Boundaries · Maintainable Builds",
    rotate: -1.5,
  },
  {
    number: "02",
    tag: "Applied AI",
    title: "Dependable AI With Guardrails",
    statement:
      "Rather than bolting on fragile prompts, we engineer agentic workflows with deterministic validation, clear permissions, and human oversight.",
    detail: "Structured Outputs · Workflow Automation · Predictable Routing",
    rotate: 1.2,
  },
  {
    number: "03",
    tag: "Mentorship",
    title: "Genuine Student & College Guidance",
    statement:
      "Students and departments receive real, reproducible implementations with line-by-line walkthroughs—so learners truly understand every module.",
    detail: "Mini Projects · Final-Year Builds · Technical Walkthroughs",
    rotate: -1.0,
  },
  {
    number: "04",
    tag: "Transparency",
    title: "Direct, Honest Collaboration",
    statement:
      "No fictional claims, no automated ticketing layers, and no generic contact forms—connect directly with builders via WhatsApp, email, or phone.",
    detail: "Zero Fake Metrics · Direct Channels · Realistic Scoping",
    rotate: 1.4,
  },
];

/**
 * Interactive draggable card deck inspired by Iris Vale's card stack,
 * adapted to showcase Logic Break Solutions' authentic engineering principles.
 * Supports drag gestures, prev/next buttons, and keyboard ArrowLeft/ArrowRight.
 */
export function PrinciplesDeck() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);

  const goNext = React.useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % principles.length);
  }, []);

  const goPrev = React.useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + principles.length) % principles.length);
  }, []);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -70 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 70 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const current = principles[activeIndex];
  const nextOne = principles[(activeIndex + 1) % principles.length];
  const nextTwo = principles[(activeIndex + 2) % principles.length];

  return (
    <section className="overflow-x-clip border-y border-border-subtle bg-misty-soft/55 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Controls & Context */}
          <ScrollReveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our Principles"
              title="Credibility through craft, not empty hype."
              italicWord="craft"
              description="Swipe, drag, or step through the four principles guiding every Logic Break Solutions engagement."
            />

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous principle card"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-strong bg-white text-gunmetal transition-colors hover:bg-buttercream cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next principle card"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-strong bg-white text-gunmetal transition-colors hover:bg-buttercream cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <span className="ml-2 font-mono text-xs tracking-[0.14em] text-plum-wine">
                {current.number} / 0{principles.length}
              </span>
            </div>
          </ScrollReveal>

          {/* Right Draggable Stacked Deck */}
          <div
            tabIndex={0}
            role="region"
            aria-label="Engineering principles card deck. Use left and right arrow keys or drag to switch cards."
            onKeyDown={handleKeyDown}
            className="relative mx-auto min-h-[340px] w-full max-w-xl focus:outline-2 focus:outline-violet sm:min-h-[360px] lg:col-span-7"
          >
            {/* Background layered cards */}
            <div
              aria-hidden="true"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `rotate(${nextTwo.rotate * 1.4}deg) translateY(14px) scale(0.94)`,
              }}
              className="absolute inset-0 rounded-[24px] border border-border-subtle bg-buttercream/80"
            />
            <div
              aria-hidden="true"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `rotate(${nextOne.rotate}deg) translateY(7px) scale(0.97)`,
              }}
              className="absolute inset-0 rounded-[24px] border border-border-subtle bg-lavender/75"
            />

            {/* Active interactive card */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.article
                key={current.number}
                drag={prefersReducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={handleDragEnd}
                whileDrag={{ scale: 0.99, rotate: direction * 2.5 }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: direction * 48,
                        rotate: current.rotate,
                      }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                  rotate: prefersReducedMotion ? 0 : current.rotate,
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: -direction * 90,
                        rotate: -direction * 4,
                      }
                }
                transition={{
                  duration: 0.34,
                  ease: motionConfig.easing.out,
                }}
                className="relative z-10 flex min-h-[320px] flex-col justify-between rounded-[24px] border border-border-subtle bg-white p-7 shadow-sm select-none sm:min-h-[340px] sm:p-9 cursor-grab active:cursor-grabbing"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-violet">
                      PRINCIPLE {current.number}
                    </span>
                    <span className="rounded-full bg-buttercream-soft px-3 py-1 font-mono text-[11px] text-plum-wine">
                      {current.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-normal leading-tight text-gunmetal">
                    {current.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-gunmetal-muted sm:text-base">
                    {current.statement}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-gunmetal-muted">
                    {current.detail}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-plum-wine/75">
                    Drag or click →
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
