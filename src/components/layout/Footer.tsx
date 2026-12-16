"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { PublicSiteSettings } from "@/lib/cms/public-data";
import { motionConfig } from "@/lib/motion-config";
import { useDeviceTierMotion } from "@/lib/use-device-tier";
import { BrandLogo } from "@/components/brand/BrandLogo";

interface FooterProps {
  logoSrc?: string | null;
  darkLogoSrc?: string | null;
  settings?: PublicSiteSettings;
}

const FOOTER_WORDMARK = "Logic Break Solutions";
const WORDMARK_CHARS = Array.from(FOOTER_WORDMARK);

/**
 * Editorial layered footer inspired by Iris Vale:
 * - Desktop (>=1024px): full curtain-like scroll-lift reveal (-14% -> 0%)
 * - Tablet (768–1023px): simplified scroll-lift reveal (-6% -> 0%)
 * - Mobile (<768px): normal document flow with staggered content & animated wordmark reveal
 * - Thin animated purple divider & direct WhatsApp/Email links
 */
export function Footer({ logoSrc, darkLogoSrc, settings }: FooterProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { tier, tierMV } = useDeviceTierMotion();
  const footerRef = React.useRef<HTMLElement | null>(null);
  const [rippleActive, setRippleActive] = React.useState(false);

  const footerColumns = settings?.footerColumns ?? siteConfig.footerColumns;
  const copyrightText = settings?.copyrightText ?? siteConfig.copyright;
  const tagline = settings?.tagline ?? siteConfig.tagline;
  const operatingLocation =
    settings?.operatingLocation ?? siteConfig.trackRecord.operatingLocation;
  const officialEmail =
    settings?.officialEmail ?? siteConfig.contact.email.displayValue;
  const contactNumber =
    settings?.contactNumber ?? siteConfig.contact.phone.displayValue;
  const whatsappHref =
    settings?.whatsappHref ?? siteConfig.contact.whatsapp.href;
  const emailHref = settings?.emailHref ?? siteConfig.contact.email.href;
  const whatsappConfigured = true;
  const emailConfigured = true;

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const activeLiftY = useTransform([scrollYProgress, tierMV], ([v, t]: number[]) => {
    if (t === 0) return "0%";
    const startPct = t === 2 ? -14 : -6;
    const val = startPct + -startPct * Math.max(0, Math.min(1, v));
    return `${val.toFixed(2)}%`;
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      id="footer-contact"
      className="relative flex w-full flex-col overflow-x-clip bg-plum-wine text-white"
    >
      {/* Thin animated purple divider */}
      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={motionConfig.viewport}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "left" }}
        className="h-0.5 w-full bg-linear-to-r from-violet via-lavender to-misty-blue"
      />

      <motion.div
        style={
          prefersReducedMotion || tier === "mobile"
            ? undefined
            : { y: activeLiftY }
        }
        className="mx-auto flex w-full max-w-7xl flex-col px-4 pt-14 pb-6 will-change-transform sm:px-6 sm:pt-20 sm:pb-8 lg:px-8"
      >
        {/* Top Row — Staggered mobile sequence & responsive columns */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-12 lg:gap-16">
            {footerColumns.map((column, columnIndex) => (
              <motion.div
                key={column.heading}
                initial={
                  tier === "mobile" && !prefersReducedMotion
                    ? { opacity: 0, y: 16 }
                    : false
                }
                whileInView={
                  tier === "mobile" && !prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : undefined
                }
                viewport={motionConfig.viewport}
                transition={{
                  duration: 0.45,
                  delay: columnIndex * 0.07,
                  ease: motionConfig.easing.out,
                }}
                className="flex flex-col items-start gap-4"
              >
                <span className="font-mono text-xs font-normal uppercase tracking-[0.14em] text-misty-blue/80">
                  {column.heading}
                </span>
                <ul className="flex flex-col items-start gap-2">
                  {column.links.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-8 items-center font-mono text-xs uppercase tracking-[0.1em] text-white/90 transition-opacity duration-300 hover:opacity-65"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={
              tier === "mobile" && !prefersReducedMotion
                ? { opacity: 0, y: 18 }
                : false
            }
            whileInView={
              tier === "mobile" && !prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : undefined
            }
            viewport={motionConfig.viewport}
            transition={{
              duration: 0.48,
              delay: 0.16,
              ease: motionConfig.easing.out,
            }}
            className="flex w-full max-w-md flex-col items-start gap-4"
          >
            <div className="flex w-full items-center justify-between gap-4">
              <BrandLogo tone="light" src={logoSrc} darkSrc={darkLogoSrc} />
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/90 transition-colors hover:bg-white/10 cursor-pointer"
              >
                Top
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <p className="font-mono text-xs leading-relaxed uppercase tracking-[0.08em] text-white/85">
              {copyrightText}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-misty-blue/90">
              {tagline}
            </p>
            <p className="font-mono text-[11px] text-white/75">
              {operatingLocation} · {officialEmail} · {contactNumber}
            </p>

            <div className="mt-1 flex flex-wrap gap-3">
              <Link
                href={whatsappConfigured ? whatsappHref : "/contact"}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-plum-wine transition-colors hover:bg-buttercream"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {whatsappConfigured ? "WhatsApp" : "Direct Contact"}
              </Link>
              <a
                href={emailConfigured ? emailHref : "/contact"}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Email
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* SVG Filter for lightweight hover wordmark ripple */}
        {!prefersReducedMotion ? (
          <svg className="sr-only" aria-hidden="true" width="0" height="0">
            <defs>
              <filter id="lbs-wordmark-ripple">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.015 0.04"
                  numOctaves="1"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale={rippleActive ? 6 : 0}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>
        ) : null}

        {/* Oversized Instrument Serif Wordmark with Character Reveal */}
        <div
          aria-label="Logic Break Solutions"
          onMouseEnter={() => setRippleActive(true)}
          onMouseLeave={() => setRippleActive(false)}
          className="mt-14 w-full overflow-hidden border-t border-white/15 pt-6 sm:mt-20 sm:pt-8"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={motionConfig.viewport}
            style={
              !prefersReducedMotion && rippleActive
                ? { filter: "url(#lbs-wordmark-ripple)" }
                : undefined
            }
            className="flex w-full items-baseline justify-center whitespace-pre font-display text-[clamp(2rem,8.4vw,7.4rem)] leading-[0.98] font-normal tracking-[-0.03em] text-white select-none transition-all duration-300"
          >
            {WORDMARK_CHARS.map((char, index) => (
              <span
                key={`${char}-${index}`}
                className="inline-block overflow-hidden py-1"
              >
                <motion.span
                  variants={{
                    hidden: prefersReducedMotion
                      ? { y: "0%", opacity: 1 }
                      : { y: "108%", opacity: 0 },
                    visible: {
                      y: "0%",
                      opacity: 1,
                      transition: {
                        duration: prefersReducedMotion
                          ? 0
                          : tier === "mobile"
                            ? 0.58
                            : 0.8,
                        delay: prefersReducedMotion
                          ? 0
                          : index * (tier === "mobile" ? 0.018 : 0.028),
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
