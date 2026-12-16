"use client";

import * as React from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { PublicSiteSettings } from "@/lib/cms/public-data";
import type { DbPageContentRow } from "@/lib/cms/types";
import { stripHtmlToText } from "@/lib/cms/sanitize";
import { motionConfig } from "@/lib/motion-config";
import { ButtonLink } from "@/components/ui/Button";
import { HelloCircleAnnotation } from "@/components/animations/HelloCircleAnnotation";
import { cn } from "@/lib/utils";

interface CtaSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "plum" | "buttercream";
  content?: DbPageContentRow;
  settings?: PublicSiteSettings;
  /**
   * Enables the full S-curve + square-zoom transition after How We Work on `/`.
   * Internal pages show the standalone CTA card + scroll-triggered "Let talk" note.
   */
  showEditorialFlow?: boolean;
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

export function CtaSection({
  eyebrow = "Direct Contact",
  title = "Have an Idea? Let's Build It.",
  description = "No contact forms or automated waiting queues. Connect directly with Logic Break Solutions via WhatsApp, email, or our direct directory.",
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  variant = "buttercream",
  content,
  settings,
  showEditorialFlow = false,
}: CtaSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isPlum = variant === "plum";
  const { whatsapp, email } = siteConfig.contact;
  const resolvedEyebrow = content?.eyebrow || eyebrow;
  const resolvedTitle = content?.title || title;
  const resolvedDescription = content?.body
    ? stripHtmlToText(content.body)
    : description;
  const ctaTriggerRef = React.useRef<HTMLDivElement | null>(null);
  const [letTalkActive, setLetTalkActive] = React.useState(false);

  const { scrollYProgress } = useScroll({
    target: ctaTriggerRef,
    offset: showEditorialFlow
      ? ["start 64%", "center 52%"]
      : ["start 86%", "center 68%"],
  });

  // Trigger "Let talk" strictly AFTER user scrolls AND reaches the target CTA stage
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (letTalkActive) return;
    const scrolled = typeof window !== "undefined" && window.scrollY > 24;
    if (!scrolled) return;
    const threshold = showEditorialFlow ? 0.72 : 0.28;
    if (latest >= threshold) {
      setLetTalkActive(true);
    }
  });

  // Stage 1 (0.00 -> 0.34): Left-side S-curve draws cleanly only AFTER Step 04 finishes
  const connectorLineLength = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0, 0.34, 0, 1)
  );
  const connectorLineOpacity = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0, 0.04, 0, 1)
  );
  const contactNodeScale = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.28, 0.4, 0, 1)
  );

  // Stage 2 (0.34 -> 0.74): After line touches, square zooms smoothly from 0.22 -> 1.0
  const squareScale = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.34, 0.74, 0.22, 1)
  );
  const squareDrawLength = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.36, 0.74, 0, 1)
  );
  const squareOpacity = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.16, 0.38, 0.35, 1)
  );

  // Stage 3 (0.74 -> 0.96): Direct Contact content appears ONLY after full square zoom finishes
  const contentOpacity = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.74, 0.96, 0, 1)
  );
  const contentY = useTransform([scrollYProgress], ([v]: number[]) =>
    rangeMap(v, 0.74, 0.96, 22, 0)
  );

  const waHref = primaryHref ?? settings?.whatsappHref ?? (whatsapp.isConfigured ? whatsapp.href : "/contact");
  const waText =
    primaryLabel ?? (whatsapp.isConfigured ? "Chat on WhatsApp" : "Message via WhatsApp");
  const emailHref = secondaryHref ?? settings?.emailHref ?? (email.isConfigured ? email.href : "/contact");
  const emailText =
    secondaryLabel ?? (email.isConfigured ? "Send an Email" : "Email Contact Details");

  // Internal pages: standalone CTA card with upper-right "Let talk" appearing ONLY after scrolling down to it
  if (!showEditorialFlow) {
    return (
      <section
        className={cn(
          "py-14 sm:py-20",
          isPlum ? "bg-buttercream-soft" : "bg-white"
        )}
      >
        <div ref={ctaTriggerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-2 flex min-h-[78px] justify-end pr-1 sm:mb-3 sm:min-h-[96px] sm:pr-6 lg:pr-10">
            <HelloCircleAnnotation active={letTalkActive} />
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={motionConfig.viewport}
            transition={{
              duration: 0.62,
              ease: motionConfig.easing.out,
            }}
            className={cn(
              "relative overflow-hidden rounded-[24px] p-8 sm:p-12 lg:p-14",
              isPlum
                ? "bg-plum-wine text-white"
                : "border border-border-subtle bg-buttercream text-gunmetal"
            )}
          >
            <div className="mx-auto max-w-2xl text-center">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={motionConfig.viewport}
                transition={{
                  duration: 0.5,
                  delay: 0.06,
                  ease: motionConfig.easing.out,
                }}
                className={cn(
                  "font-mono text-xs font-medium uppercase tracking-[0.16em]",
                  isPlum ? "text-misty-blue" : "text-plum-wine"
                )}
              >
                {resolvedEyebrow}
              </motion.p>
              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={motionConfig.viewport}
                transition={{
                  duration: 0.64,
                  delay: 0.12,
                  ease: motionConfig.easing.out,
                }}
                className="mt-3 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-normal leading-tight"
              >
                {resolvedTitle}
              </motion.h2>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={motionConfig.viewport}
                transition={{
                  duration: 0.58,
                  delay: 0.18,
                  ease: motionConfig.easing.out,
                }}
                className={cn(
                  "mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg",
                  isPlum ? "text-white/85" : "text-gunmetal-muted"
                )}
              >
                {resolvedDescription}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={motionConfig.viewport}
                transition={{
                  duration: 0.56,
                  delay: 0.24,
                  ease: motionConfig.easing.out,
                }}
                className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
              >
                <ButtonLink
                  href={waHref}
                  external={whatsapp.isConfigured}
                  variant={isPlum ? "buttercream" : "primary"}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  {waText}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href={emailHref}
                  variant={isPlum ? "outlineLight" : "secondary"}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  {emailText}
                </ButtonLink>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  // Homepage Editorial S-curve -> Square Zoom -> Direct Contact + "Let talk"
  return (
    <section
      className={cn(
        "pb-20 sm:pb-28 lg:pb-32",
        isPlum ? "bg-buttercream-soft" : "bg-white"
      )}
    >
      {/* Stage 1: Airy, spacious S-curve starting from top-left ending edge of How We Work */}
      <div
        ref={ctaTriggerRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="relative h-32 w-full sm:h-40 lg:h-44">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 160"
            fill="none"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
          >
            {/* Solid spacious S-curve path from top-left (0, 0) down to center (600, 160) */}
            <motion.path
              d="M 0 0 C 0 72, 160 80, 300 80 C 440 80, 600 88, 600 160"
              stroke="#592C46"
              strokeWidth="2.8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{
                pathLength: prefersReducedMotion ? 1 : connectorLineLength,
                opacity: prefersReducedMotion ? 1 : connectorLineOpacity,
              }}
            />
          </svg>

          {/* Contact anchor node seated at the exact top-center junction of the zooming square */}
          <motion.span
            aria-hidden="true"
            style={{
              scale: prefersReducedMotion ? 1 : contactNodeScale,
            }}
            className="pointer-events-none absolute -bottom-1.5 left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-plum-wine bg-violet shadow-xs will-change-transform"
          />

          {/* Handwritten "Let talk" editorial annotation — starts drawing once square zoom finishes */}
          <HelloCircleAnnotation
            active={letTalkActive}
            className="absolute right-1 bottom-3 sm:right-6 sm:bottom-5 lg:right-10 lg:bottom-6"
          />
        </div>

        {/* Stage 2: Zooming Square Surface (`origin-top` keeps top-center locked onto incoming line) */}
        <motion.div
          style={
            prefersReducedMotion
              ? { transformOrigin: "50% 0%" }
              : {
                  scale: squareScale,
                  opacity: squareOpacity,
                  transformOrigin: "50% 0%",
                }
          }
          className={cn(
            "relative overflow-hidden rounded-[24px] p-8 will-change-transform sm:p-12 lg:p-16",
            isPlum
              ? "bg-plum-wine text-white"
              : "bg-buttercream text-gunmetal"
          )}
        >
          {/* Square perimeter stroke drawing around the interior as it zooms */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 320"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)] sm:inset-4 sm:h-[calc(100%-32px)] sm:w-[calc(100%-32px)]"
          >
            <rect
              x="4"
              y="4"
              width="792"
              height="312"
              rx="18"
              stroke={isPlum ? "rgba(255,255,255,0.16)" : "rgba(89,44,70,0.14)"}
              strokeWidth="1.5"
            />
            <motion.rect
              x="4"
              y="4"
              width="792"
              height="312"
              rx="18"
              stroke={isPlum ? "#FFFFFF" : "#592C46"}
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{
                pathLength: prefersReducedMotion ? 1 : squareDrawLength,
              }}
            />
          </svg>

          {/* Stage 3: ONLY Direct Contact content — appears after full square zoom finishes */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: contentOpacity,
                    y: contentY,
                  }
            }
            className="relative z-10 mx-auto max-w-2xl py-2 text-center will-change-transform sm:py-4"
          >
            <p
              className={cn(
                "font-mono text-xs font-medium uppercase tracking-[0.16em]",
                isPlum ? "text-misty-blue" : "text-plum-wine"
              )}
            >
              {resolvedEyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-normal leading-tight">
              {resolvedTitle}
            </h2>
            <p
              className={cn(
                "mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg",
                isPlum ? "text-white/85" : "text-gunmetal-muted"
              )}
            >
              {resolvedDescription}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href={waHref}
                external={whatsapp.isConfigured}
                variant={isPlum ? "buttercream" : "primary"}
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {waText}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={emailHref}
                variant={isPlum ? "outlineLight" : "secondary"}
                size="lg"
                className="w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {emailText}
              </ButtonLink>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
