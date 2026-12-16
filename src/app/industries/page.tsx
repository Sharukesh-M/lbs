import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, CheckCircle2, GraduationCap } from "lucide-react";
import { audienceGroups, industryDomains } from "@/data/industries";
import { getPublishedSiteSettings } from "@/lib/cms/public-data";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Industries & Audiences",
  description:
    "How Logic Break Solutions serves businesses, startups, college students, educational institutions, and digital-first brands.",
};

export default async function IndustriesPage() {
  const siteSettings = await getPublishedSiteSettings();

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries & Audience" },
        ]}
        eyebrow="Who We Serve"
        title="Focused capabilities for businesses, students, and colleges."
        description="We structure our engineering and creative workflows differently depending on whether we are shipping commercial software or mentoring academic technical builds."
      />

      {/* Detailed Audience Sections */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {audienceGroups.map((group) => {
            const isBusiness = group.id === "businesses";
            return (
              <ScrollReveal key={group.id}>
                <article
                  id={group.id}
                  className="scroll-mt-24 rounded-3xl border border-border-subtle bg-buttercream-soft/60 p-7 sm:p-10"
                >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={
                          isBusiness
                            ? "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-blue/10 text-electric-blue"
                            : "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum-wine/10 text-plum-wine"
                        }
                      >
                        {isBusiness ? (
                          <Building2 className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                      <Badge variant={isBusiness ? "electric" : "plum"}>
                        {group.eyebrow}
                      </Badge>
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-gunmetal sm:text-3xl">
                      {group.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-gunmetal-muted">
                      {group.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {group.recommendedServices.map((srv) => (
                        <Link
                          key={srv.href}
                          href={srv.href}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border-subtle bg-white px-4 py-2 text-xs font-semibold text-gunmetal transition-colors hover:border-electric-blue hover:text-electric-blue"
                        >
                          {srv.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                    <ImageReveal
                      delay={0.05}
                      className="sm:col-span-2 flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-white p-4"
                    >
                      <Image
                        src={group.illustration}
                        alt={group.illustrationAlt}
                        width={420}
                        height={280}
                        className="h-full w-auto object-contain"
                      />
                    </ImageReveal>
                    <ScrollReveal delay={0.08} className="rounded-2xl border border-border-subtle bg-white p-6">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-gunmetal-muted">
                        Common Challenges
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm text-gunmetal">
                        {group.challenges.map((item) => (
                          <li key={item} className="leading-relaxed">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </ScrollReveal>

                    <ScrollReveal delay={0.14} className="rounded-2xl border border-border-subtle bg-white p-6">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-plum-wine">
                        How We Deliver
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {group.solutions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-gunmetal"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-electric-blue"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </ScrollReveal>
                  </div>
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Domain Focus */}
      <section className="border-t border-border-subtle bg-misty-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Focus Domains"
            title="Environments where our solutions fit best."
          />
          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industryDomains.map((domain) => (
              <StaggerItem key={domain.name}>
                <div className="h-full rounded-2xl border border-border-subtle bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-gunmetal">
                    {domain.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gunmetal-muted">
                    {domain.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Direct Conversation"
        title="Ready to discuss your business or academic goal?"
        description="Contact Logic Break Solutions directly via WhatsApp, email, or phone."
        settings={siteSettings}
      />
    </>
  );
}
