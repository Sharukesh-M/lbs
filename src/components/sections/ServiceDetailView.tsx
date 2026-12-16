import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  GraduationCap,
  Lightbulb,
  Megaphone,
  Monitor,
  Network,
  Palette,
  Smartphone,
  Video,
} from "lucide-react";
import {
  serviceCategories,
  type ServiceCategory,
  type ServiceIconName,
} from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";

const offeringIconMap: Record<
  ServiceIconName,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Code2,
  Monitor,
  Smartphone,
  BrainCircuit,
  Bot,
  Network,
  GraduationCap,
  BookOpen,
  Lightbulb,
  Palette,
  Video,
  Megaphone,
};

import type { PublicSiteSettings } from "@/lib/cms/public-data";
import { stripHtmlToText } from "@/lib/cms/sanitize";

interface ServiceDetailViewProps {
  service: ServiceCategory;
  allServices?: ServiceCategory[];
  settings?: PublicSiteSettings;
}

export function ServiceDetailView({
  service,
  allServices = serviceCategories,
  settings,
}: ServiceDetailViewProps) {
  const otherServices = allServices.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        eyebrow={`Service ${service.code} · ${service.audience}`}
        title={service.title}
        description={service.headline}
        surface="buttercream"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="primary" size="lg">
            Discuss This Service
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary" size="lg">
            View Related Projects
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview, Illustration & Capabilities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Overview"
                title="How we approach this practice area."
                description={stripHtmlToText(service.overview)}
              />

              <div className="mt-7 rounded-2xl border border-border-subtle bg-buttercream-soft p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-plum-wine">
                  Core Domains & Technologies
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.capabilities.map((cap) => (
                    <Badge key={cap} variant="misty">
                      {cap}
                    </Badge>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-gunmetal-muted">
                  Specific tooling is selected per project based on
                  performance, maintainability, and budget constraints.
                </p>
              </div>
            </ScrollReveal>

            <ImageReveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border-subtle bg-buttercream-soft/70 p-6 sm:p-8">
                <Image
                  src={service.illustration}
                  alt={service.illustrationAlt}
                  width={900}
                  height={620}
                  className="h-auto w-full object-contain"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Four Offerings */}
      <section className="border-y border-border-subtle bg-buttercream-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Breakdown"
            title="Key capabilities and deliverables."
            description="Each engagement is scoped with explicit deliverables and clear technical ownership."
          />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.offerings.map((offering) => {
              const Icon = offeringIconMap[offering.iconName];
              return (
                <StaggerItem key={offering.title} className="h-full">
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 sm:p-7">
                    <div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet/10 text-violet transition-transform duration-300 group-hover:scale-105">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="mt-4 font-display text-xl font-bold text-gunmetal">
                        {offering.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-gunmetal-muted">
                        {offering.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-border-subtle pt-5">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-plum-wine">
                        Typical Deliverables
                      </p>
                      <ul className="mt-3 space-y-2">
                        {offering.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-gunmetal"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-electric-blue"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Delivery Sequence */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engagement Flow"
            title="How we take your project from brief to completion."
          />

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.engagementSteps.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-2xl border border-border-subtle bg-misty-soft/60 p-6">
                  <span className="font-mono text-xs font-semibold text-electric-blue">
                    PHASE {item.step}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-gunmetal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gunmetal-muted">
                    {item.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Other Services */}
      <section className="border-t border-border-subtle bg-buttercream-soft/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-plum-wine">
              Explore Other Services
            </p>
          </ScrollReveal>
          <StaggerContainer className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((other) => (
              <StaggerItem key={other.id}>
                <Link
                  href={other.href}
                  className="group flex h-full items-center justify-between rounded-2xl border border-border-subtle bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-blue"
                >
                  <div>
                    <span className="font-mono text-[11px] text-gunmetal-muted">
                      {other.code}
                    </span>
                    <p className="mt-1 font-display text-base font-bold text-gunmetal group-hover:text-electric-blue">
                      {other.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-gunmetal-muted group-hover:text-electric-blue"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection
        variant="plum"
        eyebrow="Direct Inquiry"
        title={`Need help with ${service.title}?`}
        description="Message us directly on WhatsApp or email to share your goals, timeline, and technical requirements."
        settings={settings}
      />
    </>
  );
}
