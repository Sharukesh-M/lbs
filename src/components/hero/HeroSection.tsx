"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { DbPageContentRow } from "@/lib/cms/types";
import type { PublicSiteSettings } from "@/lib/cms/public-data";
import { stripHtmlToText } from "@/lib/cms/sanitize";
import { motionConfig } from "@/lib/motion-config";
import { ButtonLink } from "@/components/ui/Button";
import { HelloGreeting } from "@/components/animations/HelloGreeting";
import { useDeviceTierMotion } from "@/lib/use-device-tier";

interface HeroSectionProps {
  content?: DbPageContentRow;
  settings?: PublicSiteSettings;
}

function buildHeadlineWords(headline: string) {
  const tokens = headline.trim().split(/\s+/).filter(Boolean);
  return tokens.map((word) => {
    const cleanUpper = word.replace(/[^A-Z]/gi, "").toUpperCase();
    const isItalicAccent =
      cleanUpper === "LOGIC" || cleanUpper === "FUTURE" || word.endsWith(".");
    return { text: word, italic: isItalicAccent };
  });
}

function subscribeIntroDone(callback: () => void) {
  window.addEventListener("lbs-intro-state-change", callback);
  return () => window.removeEventListener("lbs-intro-state-change", callback);
}

function getIntroIsDoneSnapshot(): boolean {
  try {
    const state = document.documentElement.dataset.lbsIntro;
    return state !== "pending" && state !== "active";
  } catch {
    return true;
  }
}

function getServerIntroDone(): boolean {
  return true;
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
  const ratio = clamp01((v - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * ratio;
}

/**
 * Full-width Editorial Typography Hero using exact supplied company copy & statistics:
 * - Headline: "WE BREAK THE LOGIC. WE BUILD THE FUTURE."
 * - CTAs: "Explore Our Services" & "Start a Project"
 * - 4 verified statistics integrated cleanly below CTAs
 * - Continuous scroll-linked typography motion across desktop, tablet, and mobile
 */
export function HeroSection({ content, settings }: HeroSectionProps = {}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { tier, tierMV } = useDeviceTierMotion();

  const meta = (content?.meta_json || {}) as {
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
    stats?: { value: string; label: string }[];
  };

  const headline = content?.title || siteConfig.heroHeadline;
  const headlineWords = React.useMemo(
    () => buildHeadlineWords(headline),
    [headline]
  );
  const heroDescription = content?.body
    ? stripHtmlToText(content.body)
    : siteConfig.description;
  const primaryCtaLabel = meta.primaryCtaLabel || "Explore Our Services";
  const primaryCtaHref = meta.primaryCtaHref || "/services";
  const secondaryCtaLabel = meta.secondaryCtaLabel || "Start a Project";
  const secondaryCtaHref = meta.secondaryCtaHref || "/contact";
  const companyStats =
    Array.isArray(meta.stats) && meta.stats.length > 0
      ? meta.stats
      : siteConfig.companyStats;
  const companyName = settings?.companyName || siteConfig.companyName;
  const operatingLocation =
    settings?.operatingLocation || siteConfig.trackRecord.operatingLocation;
  const tagline = content?.eyebrow || settings?.tagline || siteConfig.tagline;
  const introDone = React.useSyncExternalStore(
    subscribeIntroDone,
    getIntroIsDoneSnapshot,
    getServerIntroDone
  );
  const active = Boolean(introDone || prefersReducedMotion);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) =>
    rangeMap(v, 0, 1, 0, t === 2 ? -54 : t === 1 ? -62 : -72)
  );
  const headlineOpacity = useTransform(
    [scrollYProgress, tierMV],
    ([v, t]: number[]) =>
      t === 0 ? rangeMap(v, 0, 0.65, 1, 0.14) : rangeMap(v, 0, 0.85, 1, 0.22)
  );

  const descY = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) =>
    rangeMap(v, 0, 1, 0, t === 2 ? -32 : t === 1 ? -38 : -46)
  );
  const descOpacity = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) =>
    t === 0 ? rangeMap(v, 0.04, 0.75, 1, 0.16) : rangeMap(v, 0.06, 0.88, 1, 0.26)
  );

  const ctaY = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) =>
    rangeMap(v, 0, 1, 0, t === 2 ? -20 : t === 1 ? -24 : -28)
  );
  const ctaOpacity = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) =>
    t === 0 ? rangeMap(v, 0.1, 0.84, 1, 0.2) : rangeMap(v, 0.12, 0.92, 1, 0.35)
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-border-subtle bg-linear-to-b from-buttercream/85 via-buttercream-soft/65 to-white pt-22 pb-12 sm:pt-28 sm:pb-16 lg:flex lg:min-h-[calc(100svh-56px)] lg:items-center lg:pt-28 lg:pb-20"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top editorial meta row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-7">
          <motion.p
            key={active ? "hero-eyebrow-live" : "hero-eyebrow-wait"}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, ease: motionConfig.easing.out }}
            className="font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-plum-wine sm:text-xs sm:tracking-[0.18em]"
          >
            {companyName} · {operatingLocation}
          </motion.p>

          <div className="hidden min-h-[54px] items-center justify-end lg:flex">
            {active ? <HelloGreeting key="desktop-motto-live" /> : null}
          </div>
        </div>

        {/* Mobile & tablet calligraphy motto */}
        <div className="mb-3 min-h-[40px] sm:mb-4 sm:min-h-[48px] lg:hidden">
          {active ? <HelloGreeting key="mobile-motto-live" /> : null}
        </div>

        {/* Full-width Editorial Headline */}
        <div className="max-w-6xl">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: headlineY, opacity: headlineOpacity }
            }
            className="will-change-transform"
          >
            <h1 className="font-display text-[clamp(2.2rem,7.6vw,5.75rem)] font-normal leading-[1.03] tracking-[-0.025em] text-gunmetal break-words">
              {headlineWords.map((word, index) => (
                <span
                  key={`${word.text}-${index}`}
                  className="-mb-2 mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom"
                >
                  <motion.span
                    key={`${word.text}-${active ? "live" : "wait"}`}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { y: "108%", opacity: 0 }
                    }
                    animate={
                      active
                        ? { y: "0%", opacity: 1 }
                        : { y: "108%", opacity: 0 }
                    }
                    transition={{
                      duration: prefersReducedMotion
                        ? 0
                        : tier === "mobile"
                          ? 0.55
                          : 0.65,
                      delay: prefersReducedMotion
                        ? 0
                        : 0.05 + index * (tier === "mobile" ? 0.04 : 0.052),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={
                      word.italic
                        ? "inline-block font-display italic text-plum-wine"
                        : "inline-block"
                    }
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>
          </motion.div>

          {/* Description + Supplied CTAs */}
          <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: descY, opacity: descOpacity }
              }
              className="will-change-transform lg:max-w-2xl"
            >
              <motion.p
                key={active ? "hero-desc-live" : "hero-desc-wait"}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.55,
                  delay: prefersReducedMotion ? 0 : 0.42,
                  ease: motionConfig.easing.out,
                }}
                className="text-[15px] leading-relaxed text-gunmetal-muted sm:text-[18px]"
              >
                {heroDescription}
              </motion.p>
            </motion.div>

            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: ctaY, opacity: ctaOpacity }
              }
              className="shrink-0 will-change-transform"
            >
              <motion.div
                key={active ? "hero-cta-live" : "hero-cta-wait"}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : 0.54,
                  ease: motionConfig.easing.out,
                }}
                className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3"
              >
                <ButtonLink
                  href={primaryCtaHref}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {primaryCtaLabel}
                  <ArrowRight
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink
                  href={secondaryCtaHref}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {secondaryCtaLabel}
                </ButtonLink>
              </motion.div>
            </motion.div>
          </div>

          {/* Supplied Company Statistics Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, delay: 0.62 }}
            className="mt-8 grid grid-cols-2 gap-4 border-t border-border-subtle pt-6 sm:mt-10 lg:grid-cols-4 lg:gap-6"
          >
            {companyStats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <p className="font-display text-2xl text-plum-wine sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gunmetal-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.72 }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border-subtle pt-4"
          >
            <a
              href="#what-we-do"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-gunmetal-muted transition-colors hover:text-plum-wine"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <span className="text-border-strong">·</span>
            <span className="font-mono text-xs text-plum-wine/85">
              {tagline}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
