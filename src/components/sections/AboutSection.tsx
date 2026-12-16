"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { AboutIdeaToImpactIllustration } from "@/components/sections/AboutIdeaToImpactIllustration";
import type { DbPageContentRow } from "@/lib/cms/types";
import { stripHtmlToText } from "@/lib/cms/sanitize";

const editorialFacts = [
  {
    label: "Mission",
    title: "Practical Software & AI",
    text: "Deliver maintainable web, mobile, desktop, SaaS, and agentic automation systems built around real operational workflows.",
  },
  {
    label: "Difference",
    title: "Honest Engineering & Mentorship",
    text: "Whether shipping commercial applications or guiding college mini and final-year projects, we prioritize code clarity over opaque shortcuts.",
  },
  {
    label: "Craft",
    title: "Technology + Creative Growth",
    text: "Pair strong engineering foundations with cohesive video editing, graphic design, and digital marketing.",
  },
] as const;

export function AboutSection({ content }: { content?: DbPageContentRow } = {}) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/*
          Responsive editorial grid:
          - Desktop (lg): Left column holds Heading + Intro + Mission/Difference/Craft; Right column holds "From idea to impact."
          - Mobile (<lg): DOM order renders Heading + Intro -> "From idea to impact." -> Mission/Difference/Craft
        */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-6">
          {/* 1. Heading & Introductory Paragraph */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <ScrollReveal>
              <SectionHeading
                eyebrow={content?.eyebrow || "About Logic Break Solutions"}
                title={
                  content?.title ||
                  "Engineering clarity built for lasting digital systems."
                }
                italicWord={content?.subtitle || "lasting"}
              />
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <p className="mt-6 text-base leading-relaxed text-gunmetal sm:mt-8 sm:text-lg">
                {content?.body
                  ? stripHtmlToText(content.body)
                  : "Logic Break Solutions is a technology and digital solutions company dedicated to turning practical ideas into dependable software, intelligent automation, and cohesive digital brand experiences."}
              </p>
            </ScrollReveal>
          </div>

          {/* 2. Right Column on Desktop / Placed directly below intro & before Mission/Difference/Craft on Mobile */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
            <AboutIdeaToImpactIllustration />
          </div>

          {/* 3. Mission, Difference, Craft & CTA */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
            <StaggerContainer className="space-y-6">
              <StaggerItem>
                <div className="divide-y divide-border-subtle border-y border-border-subtle">
                  {editorialFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine sm:col-span-3">
                        {fact.label}
                      </span>
                      <div className="sm:col-span-9">
                        <h3 className="font-display text-xl font-normal text-gunmetal">
                          {fact.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-gunmetal-muted">
                          {fact.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </StaggerItem>

              <StaggerItem>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-white px-5 py-2.5 text-sm font-medium text-gunmetal transition-colors hover:bg-buttercream-soft"
                >
                  Read Our Full Story
                  <ArrowUpRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
