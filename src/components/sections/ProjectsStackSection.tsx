"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects as fallbackProjects } from "@/data/projects";
import type { PublicProject } from "@/lib/cms/public-data";
import type { DbPageContentRow } from "@/lib/cms/types";
import { stripHtmlToText } from "@/lib/cms/sanitize";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useDeviceTierMotion, type DeviceTier } from "@/lib/use-device-tier";
import { cn } from "@/lib/utils";

const desktopCardOffsets = [
  { rotate: -0.9, shiftX: -8 },
  { rotate: 0.7, shiftX: 10 },
  { rotate: -0.5, shiftX: -6 },
  { rotate: 0.8, shiftX: 8 },
  { rotate: -0.4, shiftX: -4 },
  { rotate: 0, shiftX: 0 },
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

interface StackedProjectCardProps {
  project: PublicProject;
  index: number;
  total: number;
  tier: DeviceTier;
  tierMV: MotionValue<number>;
  stackProgress: MotionValue<number>;
}

function StackedProjectCard({
  project,
  index,
  total,
  tier,
  tierMV,
  stackProgress,
}: StackedProjectCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const offset = desktopCardOffsets[index % desktopCardOffsets.length];
  const isLast = index === total - 1;
  const stickyActive = !prefersReducedMotion;

  const segments = Math.max(1, total - 1);
  const segStart = index / segments;
  const segEnd = Math.min(1, (index + 1) / segments);

  const cardScale = useTransform(
    [stackProgress, tierMV],
    ([sv, t]: number[]) => {
      if (isLast) return 1;
      const endScale = t === 0 ? 0.94 : t === 1 ? 0.96 : 0.955;
      return rangeMap(sv, segStart, segEnd, 1, endScale);
    }
  );

  const cardY = useTransform([stackProgress, tierMV], ([sv, t]: number[]) => {
    if (isLast) return 0;
    const endY = t === 0 ? -12 : t === 1 ? -14 : -18;
    return rangeMap(sv, segStart, segEnd, 0, endY);
  });

  const cardRotate = useTransform([tierMV], ([t]: number[]) => {
    if (t === 2) return offset.rotate;
    if (t === 1) return offset.rotate * 0.45;
    return offset.rotate * 0.35;
  });

  const cardX = useTransform([tierMV], ([t]: number[]) =>
    t === 2 ? offset.shiftX : 0
  );

  const contentOpacity = useTransform(
    [stackProgress, tierMV],
    ([sv, t]: number[]) => {
      if (isLast) return 1;
      const endOp = t === 0 ? 0.65 : t === 1 ? 0.72 : 0.68;
      return rangeMap(sv, segStart, segEnd, 1, endOp);
    }
  );

  const veilOpacity = useTransform(
    [stackProgress, tierMV],
    ([sv, t]: number[]) => {
      if (isLast) return 0;
      const endVeil = t === 0 ? 0.34 : t === 1 ? 0.34 : 0.4;
      return rangeMap(sv, segStart, segEnd, 0, endVeil);
    }
  );

  const imageScale = useTransform([stackProgress], ([sv]: number[]) => {
    if (isLast) return 1;
    return rangeMap(sv, segStart, segEnd, 1, 0.96);
  });

  const stickyTop =
    tier === "desktop"
      ? 88 + index * 12
      : tier === "tablet"
        ? 76 + index * 8
        : 66 + index * 6;

  return (
    <div
      className={cn(
        stickyActive && !isLast ? "pb-8 sm:pb-12 lg:pb-16" : "pb-0",
        stickyActive ? "sticky" : "relative"
      )}
      style={
        stickyActive
          ? {
              top: `${stickyTop}px`,
              zIndex: index + 1,
            }
          : undefined
      }
    >
      <motion.article
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                y: cardY,
                scale: cardScale,
                rotate: cardRotate,
                x: cardX,
              }
        }
        className="relative overflow-hidden rounded-[20px] border border-border-subtle bg-white shadow-[0_12px_32px_-14px_rgba(52,58,64,0.14)] will-change-transform sm:rounded-[24px]"
      >
        {!prefersReducedMotion && !isLast ? (
          <motion.div
            aria-hidden="true"
            style={{ opacity: veilOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-buttercream"
          />
        ) : null}

        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
          className="grid grid-cols-1 items-stretch lg:grid-cols-12"
        >
          {/* Visual Preview */}
          <div className="order-1 flex items-center justify-center border-b border-border-subtle bg-buttercream-soft/80 p-3.5 sm:p-7 lg:order-2 lg:col-span-6 lg:border-b-0 lg:border-l lg:p-8">
            <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white/85 p-3 sm:h-auto sm:aspect-16/10 sm:rounded-2xl sm:p-4">
              <motion.div
                style={
                  prefersReducedMotion ? undefined : { scale: imageScale }
                }
                className="flex h-full w-full items-center justify-center will-change-transform"
              >
                <Image
                  src={project.image ?? project.visualFallback}
                  alt={project.imageAlt}
                  width={640}
                  height={400}
                  className="h-full w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
                />
              </motion.div>
            </div>
          </div>

          {/* Left Editorial Content */}
          <div className="order-2 flex flex-col justify-between p-4 sm:p-8 lg:order-1 lg:col-span-6 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.16em] text-plum-wine sm:text-xs">
                  PROJECT {project.number}
                </span>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <Badge variant="violet">{project.category}</Badge>
                  <Badge variant="neutral">{project.status}</Badge>
                </div>
              </div>

              <h3 className="mt-2.5 font-display text-[clamp(1.45rem,4.6vw,2.65rem)] font-normal leading-[1.08] text-gunmetal sm:mt-5">
                {project.name}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gunmetal-muted sm:mt-4 sm:line-clamp-none sm:text-base">
                {project.description ??
                  "Full project description, capabilities, technology stack, and architecture specifications pending supplied company content."}
              </p>
            </div>

            <div className="mt-3.5 border-t border-border-subtle pt-3 sm:mt-7 sm:pt-5">
              {project.techStack.length > 0 ? (
                <div className="mb-3 flex flex-wrap gap-1 sm:gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-misty-soft px-2.5 py-0.5 font-mono text-[10px] text-gunmetal sm:px-3 sm:py-1 sm:text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : null}

              <div>
                <Link
                  href="/projects"
                  className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-plum-wine transition-colors hover:text-violet sm:min-h-10 sm:text-sm"
                >
                  View Project Case
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

/**
 * Sticky overlapping project card stack across Desktop, Tablet, AND Mobile
 * featuring the 6 official Logic Break Solutions projects.
 */
export function ProjectsStackSection({
  projects = fallbackProjects,
  headingContent,
}: {
  projects?: PublicProject[];
  headingContent?: DbPageContentRow;
} = {}) {
  const { tier, tierMV } = useDeviceTierMotion();
  const stackContainerRef = React.useRef<HTMLDivElement | null>(null);
  const showcaseProjects = projects.slice(0, 6);

  const { scrollYProgress: stackProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start 84px", "end end"],
  });

  return (
    <section className="border-y border-border-subtle bg-buttercream py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <SectionHeading
            eyebrow={headingContent?.eyebrow || "Projects and Case Studies"}
            title={
              headingContent?.title ||
              "Work built for intelligent business systems."
            }
            italicWord={headingContent?.subtitle || "intelligent"}
            description={
              headingContent?.body
                ? stripHtmlToText(headingContent.body)
                : "Six core Logic Break Solutions AI, SaaS, mobile, enterprise web, and digital growth systems."
            }
          />
          <ButtonLink
            href="/projects"
            variant="secondary"
            size="md"
            className="self-start sm:self-auto"
          >
            Explore All Projects
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </ScrollReveal>

        <div
          ref={stackContainerRef}
          className="mt-8 space-y-6 sm:mt-12 sm:space-y-8 lg:space-y-10"
        >
          {showcaseProjects.map((project, index) => (
            <StackedProjectCard
              key={project.slug}
              project={project}
              index={index}
              total={showcaseProjects.length}
              tier={tier}
              tierMV={tierMV}
              stackProgress={stackProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
