import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import {
  getPublishedLeadership,
  getPublishedPageContentMap,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { stripHtmlToText } from "@/lib/cms/sanitize";
import { Badge } from "@/components/ui/Badge";
import { SafeRichText } from "@/components/ui/SafeRichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded on 22 August 2026, Logic Break Solutions builds scalable applications, intelligent AI systems, modern websites, and SaaS platforms.",
};

const defaultPillars = [
  {
    number: "01",
    title: "OUR MISSION",
    description:
      "To develop innovative, intelligent, and scalable digital solutions that create meaningful real-world impact.",
  },
  {
    number: "02",
    title: "OUR VISION",
    description:
      "To become a technology-driven company recognized for innovation, excellence, and intelligent software development.",
  },
  {
    number: "03",
    title: "OUR APPROACH",
    description:
      "Combining creativity, advanced technology, and engineering expertise to deliver impactful digital products.",
  },
];

export default async function AboutPage() {
  const [aboutContent, leadership, siteSettings] = await Promise.all([
    getPublishedPageContentMap("about"),
    getPublishedLeadership(),
    getPublishedSiteSettings(),
  ]);

  const heroSec = aboutContent.hero;
  const storySec = aboutContent.story;
  const pillarsSec = aboutContent.pillars;

  const storyMeta = (storySec?.meta_json || {}) as {
    secondaryParagraph?: string;
    foundedShort?: string;
    globalDeliveries?: string;
    deepTechTag?: string;
    completedProjectsValue?: string;
    completedProjectsSummary?: string;
    foundedDate?: string;
    operatingLocation?: string;
  };

  const pillarsMeta = (pillarsSec?.meta_json || {}) as {
    items?: { number: string; title: string; description: string }[];
  };

  const companyPillars =
    Array.isArray(pillarsMeta.items) && pillarsMeta.items.length > 0
      ? pillarsMeta.items
      : defaultPillars;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow={heroSec?.eyebrow || "WE ARE LOGIC BREAK SOLUTIONS."}
        title={heroSec?.title || "Innovation Begins Where Limitations End."}
        description={
          heroSec?.body
            ? stripHtmlToText(heroSec.body)
            : "Founded on 22 August 2026, Logic Break Solutions was established with a vision to transform innovative ideas into meaningful technological solutions."
        }
      />

      {/* Supplied Company Story & Track Record Details */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <StaggerContainer className="space-y-5 text-base leading-relaxed text-gunmetal sm:text-lg lg:col-span-7">
              <StaggerItem>
                {storySec?.body ? (
                  <SafeRichText content={storySec.body} />
                ) : (
                  <p>
                    We are a technology-driven company passionate about
                    Artificial Intelligence, software engineering, automation,
                    and digital innovation. Our team focuses on developing
                    scalable applications, intelligent AI systems, modern
                    websites, and SaaS platforms that address real-world
                    challenges.
                  </p>
                )}
              </StaggerItem>
              <StaggerItem>
                <p className="text-gunmetal-muted">
                  {storyMeta.secondaryParagraph ||
                    "We believe technology should not simply solve problems but create new opportunities. At Logic Break Solutions, we don't just build software. We build possibilities."}
                </p>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Badge variant="plum">
                    {storyMeta.foundedShort || siteConfig.trackRecord.foundedShort}
                  </Badge>
                  <Badge variant="electric">
                    {storyMeta.globalDeliveries ||
                      siteConfig.trackRecord.globalDeliveries}
                  </Badge>
                  <Badge variant="violet">
                    {storyMeta.deepTechTag || siteConfig.trackRecord.deepTechTag}
                  </Badge>
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Company Track Record */}
            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              <StaggerItem>
                <div className="rounded-2xl border border-border-subtle bg-buttercream-soft p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum-wine">
                    Completed Projects
                  </p>
                  <p className="mt-2 font-display text-3xl text-gunmetal">
                    {storyMeta.completedProjectsValue || "50+"}
                  </p>
                  <p className="mt-1 text-xs text-gunmetal-muted">
                    {storyMeta.completedProjectsSummary ||
                      siteConfig.trackRecord.completedSummary}
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="rounded-2xl border border-border-subtle bg-misty-soft/65 p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum-wine">
                    Founded
                  </p>
                  <p className="mt-2 font-display text-2xl text-gunmetal">
                    {storyMeta.foundedDate || siteConfig.trackRecord.founded}
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem className="sm:col-span-2">
                <div className="rounded-2xl border border-border-subtle bg-white p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum-wine">
                    Operating Location
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-medium text-gunmetal">
                    {storyMeta.operatingLocation ||
                      siteSettings.operatingLocation}
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Supplied Company Pillars */}
      <section className="border-y border-border-subtle bg-buttercream-soft py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={pillarsSec?.eyebrow || "Company Pillars"}
            title={pillarsSec?.title || "Our Mission, Vision, and Approach."}
            italicWord={pillarsSec?.subtitle || "Approach"}
          />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {companyPillars.map((pillar) => (
              <StaggerItem key={pillar.number}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 sm:p-7">
                  <div>
                    <span className="font-mono text-xs tracking-[0.16em] text-violet">
                      {pillar.number} — {pillar.title}
                    </span>
                    <p className="mt-4 text-base leading-relaxed text-gunmetal">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Executive Leadership & Co-Partners */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Executive Leadership and Partners"
            title="Leadership guiding Logic Break Solutions."
            italicWord="Leadership"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Founder */}
            <ScrollReveal className="lg:col-span-5">
              <article className="flex h-full flex-col justify-between rounded-3xl border border-plum-wine/20 bg-buttercream-soft p-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Badge variant="plum">Founder</Badge>
                      <h2 className="mt-4 font-display text-3xl font-normal text-gunmetal">
                        {leadership.founder.name}
                      </h2>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-plum-wine">
                        {leadership.founder.role}
                      </p>
                    </div>
                    {leadership.founder.imageUrl ? (
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-plum-wine/20 bg-white">
                        <Image
                          src={leadership.founder.imageUrl}
                          alt={leadership.founder.imageAlt}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
                {leadership.founder.statement ? (
                  <blockquote className="mt-6 border-l-2 border-plum-wine pl-4 text-sm leading-relaxed text-gunmetal-muted">
                    <SafeRichText content={leadership.founder.statement} />
                  </blockquote>
                ) : (
                  <p className="mt-6 font-mono text-xs text-gunmetal-muted">
                    Founder statement pending supplied copy.
                  </p>
                )}
              </article>
            </ScrollReveal>

            {/* Co-Partners */}
            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {leadership.coPartners.map((partner, idx) => (
                <StaggerItem key={partner.id}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-violet">
                          0{idx + 1} · {partner.designation}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-normal text-gunmetal">
                          {partner.name}
                        </h3>
                      </div>
                      {partner.imageUrl ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-buttercream-soft">
                          <Image
                            src={partner.imageUrl}
                            alt={partner.imageAlt}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Connect"
        title="Start a project with Logic Break Solutions."
        description="Reach us directly via WhatsApp, phone, or official email."
        settings={siteSettings}
      />
    </>
  );
}
