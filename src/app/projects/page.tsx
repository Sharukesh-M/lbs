import type { Metadata } from "next";
import { Info } from "lucide-react";
import { portfolioMetadata } from "@/data/projects";
import {
  getPublishedProjects,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore Logic Break Solutions software, mobile, AI, SaaS, and creative architecture showcases and prototypes.",
};

export default async function ProjectsPage() {
  const [projects, siteSettings] = await Promise.all([
    getPublishedProjects(),
    getPublishedSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="Portfolio"
        title="Software, AI, and creative architectures."
        description="Filter across Web, Mobile, AI, SaaS, and Creative work. Every prototype or reference demonstration is labeled transparently with its problem statement, solution overview, and technology stack."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-10 flex items-start gap-3 rounded-2xl border border-misty-blue bg-misty-soft p-5">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-electric-blue"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-bold text-gunmetal">
                  {portfolioMetadata.noticeTitle}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-gunmetal-muted">
                  {portfolioMetadata.noticeDescription}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <PortfolioGrid projects={projects} />
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Custom Builds"
        title="Want to build a custom system or see a live walkthrough?"
        description="Reach out via WhatsApp or email to request a technical walkthrough or discuss your project requirements."
        settings={siteSettings}
      />
    </>
  );
}
