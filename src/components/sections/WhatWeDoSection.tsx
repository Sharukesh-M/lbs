"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  serviceCategories as fallbackServiceCategories,
  type ServiceCategory,
  type ServiceSlug,
} from "@/data/services";
import type { DbPageContentRow } from "@/lib/cms/types";
import { stripHtmlToText } from "@/lib/cms/sanitize";
import { motionConfig } from "@/lib/motion-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";

/**
 * Interactive Iris Vale-inspired "What We Do" expandable services accordion:
 * - One service expanded at a time (01 default open)
 * - Expands on hover, click/tap, or keyboard activation
 * - Reveals illustration visual with dark caption treatment, summary, deliverables, and link
 */
export function WhatWeDoSection({
  services = fallbackServiceCategories,
  headingContent,
}: {
  services?: ServiceCategory[];
  headingContent?: DbPageContentRow;
} = {}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeId, setActiveId] = React.useState<ServiceSlug>(
    services[0]?.id ?? "software-development"
  );

  return (
    <section id="what-we-do" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={headingContent?.eyebrow || "Capabilities"}
            title={headingContent?.title || "What We Do"}
            italicWord={headingContent?.subtitle || "Do"}
            description={
              headingContent?.body
                ? stripHtmlToText(headingContent.body)
                : "Select any capability below to inspect how we design, engineer, and deliver solutions across software, AI, academics, and digital growth."
            }
          />
          <ButtonLink
            href="/services"
            variant="secondary"
            size="md"
            className="self-start sm:self-auto"
          >
            All Services
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </ButtonLink>
        </ScrollReveal>

        <div className="mt-12 divide-y divide-border-subtle border-y border-border-subtle">
          {services.map((service, index) => {
            const isOpen = activeId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 14 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={motionConfig.viewport}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: motionConfig.easing.out,
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setActiveId(service.id);
                  }
                }}
                className={cn(
                  "transition-colors duration-200",
                  isOpen ? "bg-buttercream-soft/45" : "hover:bg-buttercream-soft/25"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-6 text-left sm:px-5 sm:py-8"
                >
                  <div className="flex flex-wrap items-baseline gap-3 sm:gap-6">
                    <span className="font-mono text-xs tracking-[0.16em] text-violet sm:text-sm">
                      {service.code}
                    </span>
                    <h3
                      className={cn(
                        "font-display text-[clamp(1.55rem,3.4vw,2.65rem)] font-normal leading-tight transition-colors duration-200",
                        isOpen ? "text-plum-wine italic" : "text-gunmetal"
                      )}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Animated Plus / Minus indicator */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                      isOpen
                        ? "border-plum-wine bg-plum-wine text-white"
                        : "border-border-subtle bg-white text-gunmetal"
                    )}
                  >
                    <span className="h-[1.5px] w-3.5 rounded-full bg-current" />
                    <motion.span
                      initial={false}
                      animate={{
                        scaleY: isOpen ? 0 : 1,
                        opacity: isOpen ? 0 : 1,
                      }}
                      transition={{ duration: 0.2, ease: motionConfig.easing.out }}
                      className="absolute h-3.5 w-[1.5px] rounded-full bg-current"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: 0.32,
                        ease: motionConfig.easing.out,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 items-center gap-8 px-2 pb-8 sm:px-5 lg:grid-cols-12">
                        {/* Visual Frame with smooth scale reveal + dark badge */}
                        <div className="lg:col-span-5">
                          <motion.div
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, scale: 0.96, y: 8 }
                            }
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              ease: motionConfig.easing.out,
                            }}
                            className="relative overflow-hidden rounded-[24px] border border-border-subtle bg-white p-5"
                          >
                            <Image
                              src={service.illustration}
                              alt={service.illustrationAlt}
                              width={520}
                              height={360}
                              className="mx-auto h-44 w-auto object-contain sm:h-52"
                            />
                            <div className="mt-3 flex items-center justify-between rounded-xl bg-gunmetal px-3.5 py-2 text-white">
                              <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                                {service.audience}
                              </span>
                              <span className="font-mono text-[11px] text-lavender">
                                {service.code} / 04
                              </span>
                            </div>
                          </motion.div>
                        </div>

                        {/* Service Description, Highlights & Action */}
                        <div className="lg:col-span-7">
                          <p className="text-base leading-relaxed text-gunmetal sm:text-lg">
                            {service.overview}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {service.highlights.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-border-subtle bg-white px-3.5 py-1.5 text-xs font-medium text-gunmetal"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6">
                            <Link
                              href={service.href}
                              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-plum-wine px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-plum-wine-deep"
                            >
                              Explore {service.shortTitle}
                              <ArrowUpRight
                                className="h-4 w-4"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
