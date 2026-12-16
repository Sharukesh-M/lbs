import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import {
  getPublishedCoreServices,
  getPublishedPracticeServices,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { SafeRichText } from "@/components/ui/SafeRichText";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Logic Break Solutions core services: Web Development, App Development, AI Scalable Solutions, SaaS Project Development, UI/UX Designing, and AI Agent Automation.",
};

export default async function ServicesPage() {
  const [suppliedServices, practiceServices, siteSettings] = await Promise.all([
    getPublishedCoreServices(),
    getPublishedPracticeServices(),
    getPublishedSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Services"
        title="Six focused engineering & AI capabilities."
        description="Core digital product, UI/UX design, SaaS engineering, and autonomous AI agent offerings at Logic Break Solutions."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="primary" size="lg">
            Start a Project
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary" size="lg">
            View Projects
          </ButtonLink>
        </div>
      </PageHero>

      {/* Supplied Core Services */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Services"
            title="Web, App, AI, SaaS, UI/UX, and AI Agent Automation."
            italicWord="AI"
          />

          <ScrollReveal delay={0.08}>
            <div className="mt-6 mb-10 flex items-start gap-3 rounded-2xl border border-misty-blue bg-misty-soft p-5">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-electric-blue"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-gunmetal">
                Listing our published core service capabilities. Full descriptions and offerings can be updated directly through the Logic Break Solutions Admin CMS.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suppliedServices.map((srv) => (
              <StaggerItem key={srv.id}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-buttercream-soft/45 p-6 transition-colors hover:border-plum-wine/35">
                  <div>
                    <div className="flex items-center justify-between">
                      <Badge variant="plum">{srv.number}</Badge>
                      <Badge variant="neutral">Core Service</Badge>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-normal text-gunmetal">
                      {srv.title}
                    </h2>
                    {srv.description ? (
                      <SafeRichText
                        content={srv.description}
                        className="mt-2.5 text-sm leading-relaxed text-gunmetal-muted"
                      />
                    ) : (
                      <p className="mt-2.5 text-sm leading-relaxed text-gunmetal-muted">
                        Exact service description pending supplied company content.
                      </p>
                    )}
                  </div>
                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <Link
                      href={srv.routeHref}
                      className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-plum-wine transition-colors hover:text-violet"
                    >
                      View Practice Area
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Practice Route Breakdowns */}
      <section className="border-t border-border-subtle bg-buttercream-soft py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Practice Routes"
            title="Dedicated service route breakdowns."
          />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {practiceServices.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Start Today"
        title="Ready to start a project?"
        description="Connect directly via WhatsApp or official email to discuss your technical requirements."
        settings={siteSettings}
      />
    </>
  );
}
