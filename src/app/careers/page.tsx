import type { Metadata } from "next";
import { ArrowRight, Info } from "lucide-react";
import { careersConfig } from "@/data/careers";
import {
  getPublishedCareers,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SafeRichText } from "@/components/ui/SafeRichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Engineering and research opportunities at Logic Break Solutions: AI / ML Research Engineer, Full-Stack Cloud Architect, and BCI & Signal Processing Fellow.",
};

export default async function CareersPage() {
  const [opportunities, siteSettings] = await Promise.all([
    getPublishedCareers(),
    getPublishedSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow="Careers"
        title="Opportunities at Logic Break Solutions."
        description={careersConfig.intro}
      >
        <ButtonLink href="/contact" variant="primary" size="lg">
          Connect Directly
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageHero>

      <section className="border-t border-border-subtle bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Open Opportunities"
            title="Three specialized tracks."
            italicWord="specialized"
          />

          <ScrollReveal delay={0.08}>
            <div className="mt-6 mb-10 flex items-start gap-3 rounded-2xl border border-misty-blue bg-misty-soft p-5">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-electric-blue"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-gunmetal">
                {careersConfig.hiringNotice}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {opportunities.map((role, index) => (
              <StaggerItem key={role.id}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-buttercream-soft/45 p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="plum">0{index + 1}</Badge>
                      <Badge variant="neutral">
                        {role.employmentType ?? "Employment Type Pending"}
                      </Badge>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-normal text-gunmetal">
                      {role.title}
                    </h2>
                    {role.description ? (
                      <SafeRichText
                        content={role.description}
                        className="mt-3 text-sm leading-relaxed text-gunmetal-muted"
                      />
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-gunmetal-muted">
                        Full role description pending supplied company content.
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                    <span className="font-mono text-[11px] text-gunmetal-muted">
                      {siteSettings.officialEmail}
                    </span>
                    <ButtonLink href="/contact" variant="secondary" size="sm">
                      Contact Us
                    </ButtonLink>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Apply Directly"
        title="Interested in collaborating with our team?"
        description="Reach out via WhatsApp or official email."
        settings={siteSettings}
      />
    </>
  );
}
