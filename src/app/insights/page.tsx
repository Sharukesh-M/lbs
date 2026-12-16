import type { Metadata } from "next";
import { BookOpen, Info } from "lucide-react";
import { insightsMetadata, insightArticles } from "@/data/insights";
import { getPublishedSiteSettings } from "@/lib/cms/public-data";
import { Badge } from "@/components/ui/Badge";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

export const metadata: Metadata = {
  title: "Insights & Technical Notes",
  description:
    "Engineering notes, AI workflow principles, academic project guides, and digital growth perspectives from Logic Break Solutions.",
};

export default async function InsightsPage() {
  const siteSettings = await getPublishedSiteSettings();

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        eyebrow="Articles & Updates"
        title="Engineering notes and practical technical guidance."
        description="Structured perspectives on software architecture, dependable AI automation, college project engineering, and digital brand communication."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-10 flex items-start gap-3 rounded-2xl border border-misty-blue bg-misty-soft p-5">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-electric-blue"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-gunmetal">
                {insightsMetadata.notice}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {insightArticles.map((article) => (
              <StaggerItem key={article.slug}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant={
                          article.category === "AI Systems"
                            ? "violet"
                            : article.category === "Academic Guide"
                              ? "plum"
                              : article.category === "Engineering"
                                ? "electric"
                                : "misty"
                        }
                      >
                        {article.category}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-gunmetal-muted">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.status}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-gunmetal">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-gunmetal-muted">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-plum-wine">
                      Key Takeaways
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-gunmetal">
                      {article.keyTakeaways.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Collaborate"
        title="Have a technical topic or project question you want to explore?"
        description="Reach out directly through our WhatsApp or email channels."
        settings={siteSettings}
      />
    </>
  );
}
