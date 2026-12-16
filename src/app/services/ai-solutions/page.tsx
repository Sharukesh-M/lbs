import type { Metadata } from "next";
import { getServiceById } from "@/data/services";
import {
  getPublishedPracticeServices,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";

const fallbackService = getServiceById("ai-solutions");

export const metadata: Metadata = {
  title: fallbackService.title,
  description: fallbackService.summary,
};

export default async function AiSolutionsPage() {
  const [services, settings] = await Promise.all([
    getPublishedPracticeServices(),
    getPublishedSiteSettings(),
  ]);
  const service =
    services.find((s) => s.id === "ai-solutions") ?? fallbackService;

  return (
    <ServiceDetailView
      service={service}
      allServices={services}
      settings={settings}
    />
  );
}
