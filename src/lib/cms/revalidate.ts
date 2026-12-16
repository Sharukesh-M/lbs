import { revalidatePath, revalidateTag } from "next/cache";

export const CMS_CACHE_TAGS = {
  projects: "cms:projects",
  services: "cms:services",
  pageContent: "cms:page-content",
  team: "cms:team",
  careers: "cms:careers",
  settings: "cms:settings",
} as const;

export type CmsRevalidateScope =
  | "projects"
  | "services"
  | "page-content"
  | "team"
  | "careers"
  | "settings"
  | "all";

/**
 * Invalidates cached public queries & rendered routes immediately (`expire: 0`)
 * when the single administrator mutates any CMS record.
 */
export function revalidateCmsContent(scope: CmsRevalidateScope) {
  const expireNow = { expire: 0 };

  if (scope === "projects" || scope === "all") {
    revalidateTag(CMS_CACHE_TAGS.projects, expireNow);
    revalidatePath("/");
    revalidatePath("/projects");
  }

  if (scope === "services" || scope === "all") {
    revalidateTag(CMS_CACHE_TAGS.services, expireNow);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/services/software-development");
    revalidatePath("/services/ai-solutions");
    revalidatePath("/services/academic-projects");
    revalidatePath("/services/digital-creative");
  }

  if (scope === "page-content" || scope === "all") {
    revalidateTag(CMS_CACHE_TAGS.pageContent, expireNow);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/industries");
    revalidatePath("/insights");
    revalidatePath("/contact");
    revalidatePath("/careers");
  }

  if (scope === "team" || scope === "all") {
    revalidateTag(CMS_CACHE_TAGS.team, expireNow);
    revalidatePath("/about");
  }

  if (scope === "careers" || scope === "all") {
    revalidateTag(CMS_CACHE_TAGS.careers, expireNow);
    revalidatePath("/careers");
  }

  if (scope === "settings" || scope === "all") {
    revalidateTag(CMS_CACHE_TAGS.settings, expireNow);
    revalidatePath("/", "layout");
    revalidatePath("/contact");
  }
}
