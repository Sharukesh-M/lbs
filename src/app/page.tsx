import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import {
  getPublishedPageContentMap,
  getPublishedPracticeServices,
  getPublishedProjects,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { HeroSection } from "@/components/hero/HeroSection";
import { SiteMarquee } from "@/components/animations/SiteMarquee";
import { ProjectsStackSection } from "@/components/sections/ProjectsStackSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PrinciplesDeck } from "@/components/sections/PrinciplesDeck";
import { WorkingProcessSection } from "@/components/sections/WorkingProcessSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: `${siteConfig.companyName} | Turning Ideas Into Intelligent Digital Solutions`,
  description: siteConfig.description,
};

export default async function HomePage() {
  const [projects, practiceServices, homeContent, siteSettings] =
    await Promise.all([
      getPublishedProjects(),
      getPublishedPracticeServices(),
      getPublishedPageContentMap("home"),
      getPublishedSiteSettings(),
    ]);

  return (
    <>
      {/* 1. Editorial Hero with Masked Words, Statistics, and Hello + Heart */}
      <HeroSection content={homeContent.hero} settings={siteSettings} />

      {/* 2. Continuous Seamless Company Marquee */}
      <SiteMarquee />

      {/* 3. Selected Projects — Sticky Overlapping Scroll Stack */}
      <ProjectsStackSection
        projects={projects}
        headingContent={homeContent.projects_heading}
      />

      {/* 4. Interactive Services Accordion — "What We Do" */}
      <WhatWeDoSection
        services={practiceServices}
        headingContent={homeContent.services_heading}
      />

      {/* 5. Editorial About Logic Break Solutions */}
      <AboutSection content={homeContent.about_heading} />

      {/* 6. Draggable Engineering Principles Card Deck */}
      <PrinciplesDeck />

      {/* 7. Working Process */}
      <WorkingProcessSection />

      {/* 8. Editorial Contact CTA ("Have an Idea? Let's Build It.") */}
      <CtaSection
        variant="buttercream"
        showEditorialFlow
        content={homeContent.cta}
        settings={siteSettings}
      />
    </>
  );
}
