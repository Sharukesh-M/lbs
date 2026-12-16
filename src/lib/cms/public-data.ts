import { cacheLife, cacheTag } from "next/cache";
import { siteConfig } from "@/data/site";
import { projects as fallbackProjects, type ProjectItem } from "@/data/projects";
import {
  serviceCategories as fallbackServices,
  type ServiceCategory,
  type ServiceSlug,
} from "@/data/services";
import { careersConfig } from "@/data/careers";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import { CMS_CACHE_TAGS } from "@/lib/cms/revalidate";
import type {
  DbCareerRow,
  DbCompanySettingsRow,
  DbPageContentRow,
  DbProjectRow,
  DbServiceRow,
  DbTeamMemberRow,
  FooterColumnJson,
  NavLinkJson,
} from "@/lib/cms/types";

export interface PublicProject extends ProjectItem {
  id?: string;
  fullDescription?: string | null;
  galleryImages?: { url: string; alt: string }[];
  externalUrl?: string | null;
}

export interface CoreServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  description: string | null;
  iconName: string;
  imageUrl: string | null;
  routeHref: string;
}

export interface PublicLeadershipData {
  founder: {
    name: string;
    role: string;
    statement: string | null;
    imageUrl: string | null;
    imageAlt: string;
  };
  coPartners: {
    id: string;
    name: string;
    designation: string;
    imageUrl: string | null;
    imageAlt: string;
  }[];
}

export interface PublicCareerItem {
  id: string;
  slug: string;
  title: string;
  employmentType: string | null;
  description: string | null;
}

export interface PublicSiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  companyDescription: string;
  copyrightText: string;
  siteUrl: string;
  officialEmail: string;
  contactNumber: string;
  whatsappNumber: string;
  whatsappHref: string;
  emailHref: string;
  phoneHref: string;
  operatingLocation: string;
  trackRecordSummary: string;
  contactDescription: string;
  brandLogoUrl: string | null;
  brandDarkLogoUrl: string | null;
  navItems: NavLinkJson[];
  footerColumns: FooterColumnJson[];
}

function normalizeTelDigits(phone: string): string {
  return phone.replace(/[^+\d]/g, "");
}

function normalizeWaDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

function getFallbackSettings(): PublicSiteSettings {
  return {
    companyName: siteConfig.companyName,
    shortName: siteConfig.shortName,
    tagline: siteConfig.tagline,
    companyDescription: siteConfig.description,
    copyrightText: siteConfig.copyright,
    siteUrl: siteConfig.siteUrl,
    officialEmail: siteConfig.contact.email.displayValue,
    contactNumber: siteConfig.contact.phone.displayValue,
    whatsappNumber: siteConfig.contact.whatsapp.displayValue,
    whatsappHref: siteConfig.contact.whatsapp.href,
    emailHref: siteConfig.contact.email.href,
    phoneHref: siteConfig.contact.phone.href,
    operatingLocation: siteConfig.trackRecord.operatingLocation,
    trackRecordSummary: siteConfig.contact.workingHours.displayValue,
    contactDescription: `Reach out via official email (${siteConfig.contact.email.displayValue}) or WhatsApp & phone (${siteConfig.contact.whatsapp.displayValue}).`,
    brandLogoUrl: siteConfig.brandLogo.src,
    brandDarkLogoUrl: siteConfig.brandLogo.darkSrc,
    navItems: siteConfig.navItems,
    footerColumns: siteConfig.footerColumns,
  };
}

/**
 * Public published projects (reads Supabase when configured, else exact static fallback).
 */
export async function getPublishedProjects(): Promise<PublicProject[]> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.projects);
  cacheLife("hours");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallbackProjects;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .is("deleted_at", null)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data || data.length === 0) {
    return fallbackProjects;
  }

  return (data as DbProjectRow[]).map((row) => ({
    id: row.id,
    number: row.number,
    slug: row.slug,
    name: row.title,
    category: row.category,
    status:
      row.short_description || row.capabilities?.length || row.tech_stack?.length
        ? "Supplied Case Study"
        : "Architecture Pending",
    image: row.thumbnail_url,
    visualFallback: row.visual_fallback || "/images/illustrations/ai-automation.svg",
    imageAlt: row.image_alt || `${row.title} illustration`,
    description: row.short_description,
    fullDescription: row.full_description,
    capabilities: Array.isArray(row.capabilities) ? row.capabilities : [],
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images : [],
    architectureSpecHref: row.architecture_spec_url,
    externalUrl: row.external_url,
    featured: row.is_featured,
  }));
}

/**
 * Public published Core Services (6 supplied items on /services).
 */
export async function getPublishedCoreServices(): Promise<CoreServiceItem[]> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.services);
  cacheLife("hours");

  const defaults: CoreServiceItem[] = [
    { id: "core-1", number: "01", slug: "web-development", title: "Web Development", description: null, iconName: "Code2", imageUrl: null, routeHref: "/services/software-development" },
    { id: "core-2", number: "02", slug: "app-development", title: "App Development", description: null, iconName: "Smartphone", imageUrl: null, routeHref: "/services/software-development" },
    { id: "core-3", number: "03", slug: "ai-scalable-solutions", title: "AI Scalable Solutions", description: null, iconName: "BrainCircuit", imageUrl: null, routeHref: "/services/ai-solutions" },
    { id: "core-4", number: "04", slug: "saas-project-development", title: "SaaS Project Development", description: null, iconName: "Monitor", imageUrl: null, routeHref: "/services/software-development" },
    { id: "core-5", number: "05", slug: "ui-ux-designing", title: "UI/UX Designing", description: null, iconName: "Palette", imageUrl: null, routeHref: "/services/digital-creative" },
    { id: "core-6", number: "06", slug: "ai-agent-automation", title: "AI Agent Automation", description: null, iconName: "Bot", imageUrl: null, routeHref: "/services/ai-solutions" },
  ];

  const supabase = createPublicSupabaseClient();
  if (!supabase) return defaults;

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("service_kind", "core")
    .eq("status", "published")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return defaults;

  return (data as DbServiceRow[]).map((row) => ({
    id: row.id,
    number: row.code,
    slug: row.slug,
    title: row.title,
    description: row.short_description,
    iconName: row.icon_name || "Code2",
    imageUrl: row.image_url,
    routeHref: row.route_href || "/services/software-development",
  }));
}

/**
 * Public published Practice Service routes (used by Homepage "What We Do" & /services/[slug]).
 */
export async function getPublishedPracticeServices(): Promise<ServiceCategory[]> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.services);
  cacheLife("hours");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallbackServices;

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("service_kind", "practice")
    .eq("status", "published")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return fallbackServices;

  return (data as DbServiceRow[]).map((row) => {
    const fallbackMatch = fallbackServices.find((s) => s.id === row.slug);
    return {
      id: (row.slug as ServiceSlug) || "software-development",
      code: row.code,
      title: row.title,
      shortTitle: row.short_title,
      href: (row.route_href as ServiceCategory["href"]) || fallbackMatch?.href || "/services/software-development",
      audience: (row.audience as ServiceCategory["audience"]) || fallbackMatch?.audience || "Businesses",
      accent: row.accent || fallbackMatch?.accent || "electric",
      iconName: (row.icon_name as ServiceCategory["iconName"]) || fallbackMatch?.iconName || "Code2",
      illustration: row.image_url || fallbackMatch?.illustration || "/images/illustrations/software-development.svg",
      illustrationAlt: row.image_alt || fallbackMatch?.illustrationAlt || row.title,
      headline: row.headline || fallbackMatch?.headline || row.title,
      summary: row.short_description || fallbackMatch?.summary || "",
      overview: row.full_description || fallbackMatch?.overview || "",
      highlights: row.highlights?.length ? row.highlights : fallbackMatch?.highlights || [],
      offerings: (row.offerings?.length ? row.offerings : fallbackMatch?.offerings || []) as ServiceCategory["offerings"],
      capabilities: row.capabilities?.length ? row.capabilities : fallbackMatch?.capabilities || [],
      engagementSteps: row.engagement_steps?.length
        ? row.engagement_steps
        : fallbackMatch?.engagementSteps || [],
    };
  });
}

/**
 * Public Page Sections keyed by section_key (`home`, `about`, etc.).
 */
export async function getPublishedPageContentMap(
  pageKey: string
): Promise<Record<string, DbPageContentRow>> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.pageContent);
  cacheLife("hours");

  const supabase = createPublicSupabaseClient();
  if (!supabase) return {};

  const { data, error } = await supabase
    .from("page_content")
    .select("*")
    .eq("page_key", pageKey)
    .eq("status", "published")
    .order("display_order", { ascending: true });

  if (error || !data) return {};

  const map: Record<string, DbPageContentRow> = {};
  for (const row of data as DbPageContentRow[]) {
    map[row.section_key] = row;
  }
  return map;
}

/**
 * Public Leadership & Co-Partners (`founder` + `co_partner` rows from `team_members`).
 */
export async function getPublishedLeadership(): Promise<PublicLeadershipData> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.team);
  cacheLife("hours");

  const fallback: PublicLeadershipData = {
    founder: {
      name: siteConfig.leadership.founder.name,
      role: siteConfig.leadership.founder.role,
      statement: siteConfig.leadership.founder.statement,
      imageUrl: null,
      imageAlt: siteConfig.leadership.founder.name,
    },
    coPartners: siteConfig.leadership.coPartners.map((name, idx) => ({
      id: `fallback-partner-${idx}`,
      name,
      designation: "Co-Partner",
      imageUrl: null,
      imageAlt: name,
    })),
  };

  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .eq("status", "published")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return fallback;

  const rows = data as DbTeamMemberRow[];
  const founderRow = rows.find((r) => r.member_type === "founder");
  const partnerRows = rows.filter((r) => r.member_type !== "founder");

  return {
    founder: founderRow
      ? {
          name: founderRow.name,
          role: founderRow.designation,
          statement: founderRow.statement,
          imageUrl: founderRow.profile_image_url,
          imageAlt: founderRow.profile_image_alt || founderRow.name,
        }
      : fallback.founder,
    coPartners: partnerRows.map((p) => ({
      id: p.id,
      name: p.name,
      designation: p.designation,
      imageUrl: p.profile_image_url,
      imageAlt: p.profile_image_alt || p.name,
    })),
  };
}

/**
 * Public Career Opportunities.
 */
export async function getPublishedCareers(): Promise<PublicCareerItem[]> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.careers);
  cacheLife("hours");

  const fallback: PublicCareerItem[] = careersConfig.opportunities.map((c) => ({
    id: c.id,
    slug: c.id,
    title: c.title,
    employmentType: c.employmentType,
    description: c.description,
  }));

  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("career_opportunities")
    .select("*")
    .eq("status", "published")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return fallback;

  return (data as DbCareerRow[]).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    employmentType: row.employment_type,
    description: row.description,
  }));
}

/**
 * Public Company, Contact, Navigation & Footer Settings.
 */
export async function getPublishedSiteSettings(): Promise<PublicSiteSettings> {
  "use cache";
  cacheTag(CMS_CACHE_TAGS.settings);
  cacheLife("hours");

  const fallback = getFallbackSettings();
  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("company_settings")
    .select("*")
    .maybeSingle<DbCompanySettingsRow>();

  if (error || !data) return fallback;

  const waDigits = normalizeWaDigits(data.whatsapp_number);
  const telDigits = normalizeTelDigits(data.contact_number);

  return {
    companyName: data.company_name,
    shortName: data.short_name,
    tagline: data.tagline,
    companyDescription: data.company_description,
    copyrightText: data.copyright_text,
    siteUrl: data.site_url || fallback.siteUrl,
    officialEmail: data.official_email,
    contactNumber: data.contact_number,
    whatsappNumber: data.whatsapp_number,
    whatsappHref: waDigits ? `https://wa.me/${waDigits}` : fallback.whatsappHref,
    emailHref: `mailto:${data.official_email}`,
    phoneHref: telDigits ? `tel:${telDigits}` : fallback.phoneHref,
    operatingLocation: data.operating_location,
    trackRecordSummary: data.track_record_summary,
    contactDescription: data.contact_description,
    brandLogoUrl: data.brand_logo_url,
    brandDarkLogoUrl: data.brand_dark_logo_url,
    navItems: Array.isArray(data.nav_links) && data.nav_links.length > 0
      ? data.nav_links
      : fallback.navItems,
    footerColumns:
      Array.isArray(data.footer_columns) && data.footer_columns.length > 0
        ? data.footer_columns
        : fallback.footerColumns,
  };
}
