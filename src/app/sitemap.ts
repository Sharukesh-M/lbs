import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/services/software-development",
    "/services/ai-solutions",
    "/services/academic-projects",
    "/services/digital-creative",
    "/projects",
    "/industries",
    "/insights",
    "/contact",
    "/careers",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.8,
  }));
}
