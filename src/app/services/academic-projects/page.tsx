import type { Metadata } from "next";
import { getServiceById } from "@/data/services";
import {
  getPublishedPracticeServices,
  getPublishedSiteSettings,
} from "@/lib/cms/public-data";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";

const fallbackService = getServiceById("academic-projects");

export const metadata: Metadata = {
  title: fallbackService.title,
  description: fallbackService.summary,
};

export default async function AcademicProjectsPage() {
  const [services, settings] = await Promise.all([
    getPublishedPracticeServices(),
    getPublishedSiteSettings(),
  ]);
  const service =
    services.find((s) => s.id === "academic-projects") ?? fallbackService;

  return (
    <ServiceDetailView
      service={service}
      allServices={services}
      settings={settings}
    />
  );
}
