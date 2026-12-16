import { z } from "zod";

/**
 * Normalizes strings into URL-safe lowercase slugs.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

/**
 * Strips potentially unsafe HTML tags/attributes while keeping safe rich formatting tags
 * (`p`, `br`, `strong`, `b`, `em`, `i`, `u`, `ul`, `ol`, `li`, `h3`, `h4`, `blockquote`, `a`).
 */
export function sanitizeRichHtml(input: string | null | undefined): string | null {
  if (input === null || input === undefined) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const allowedTags = new Set([
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "ul",
    "ol",
    "li",
    "h3",
    "h4",
    "blockquote",
    "a",
  ]);

  let clean = trimmed
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  clean = clean.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (match, rawTag, rawAttrs) => {
    const tag = String(rawTag).toLowerCase();
    if (!allowedTags.has(tag)) return "";
    const isClosing = match.startsWith("</");
    if (isClosing) return `</${tag}>`;

    if (tag === "a") {
      const hrefMatch = String(rawAttrs).match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const rawHref = (hrefMatch?.[1] || hrefMatch?.[2] || hrefMatch?.[3] || "").trim();
      const safeHref = isSafeUrl(rawHref) ? rawHref : "";
      if (!safeHref) return `<a rel="noopener noreferrer">`;
      return `<a href="${escapeHtmlAttr(safeHref)}" target="_blank" rel="noopener noreferrer">`;
    }

    if (tag === "br") return "<br />";
    return `<${tag}>`;
  });

  return clean.trim() || null;
}

export function stripHtmlToText(html: string | null | undefined): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function isSafeUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:" ||
      parsed.protocol === "tel:"
    );
  } catch {
    return false;
  }
}

const optionalUrlSchema = z
  .string()
  .trim()
  .max(1000)
  .nullable()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine((val) => val === null || isSafeUrl(val), {
    message: "URL must be a safe http(s) URL or local path starting with /",
  });

const optionalTextSchema = (max = 500) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null));

export const publicationStatusSchema = z.enum([
  "draft",
  "published",
  "unpublished",
]);

export const projectInputSchema = z.object({
  number: z.string().trim().min(1).max(12).default("01"),
  slug: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((val) => (val ? slugify(val) : "")),
  title: z.string().trim().min(2, "Project title is required").max(180),
  category: z.enum(["Web", "Mobile", "AI", "SaaS", "Creative"]),
  short_description: optionalTextSchema(1000),
  full_description: z
    .string()
    .max(25000)
    .nullable()
    .optional()
    .transform((val) => sanitizeRichHtml(val)),
  capabilities: z
    .array(z.string().trim().min(1).max(160))
    .max(24)
    .default([]),
  tech_stack: z
    .array(z.string().trim().min(1).max(80))
    .max(30)
    .default([]),
  thumbnail_url: optionalUrlSchema,
  visual_fallback: z
    .string()
    .trim()
    .max(500)
    .default("/images/illustrations/ai-automation.svg")
    .refine(isSafeUrl, "Invalid fallback image path"),
  image_alt: z.string().trim().max(240).default(""),
  gallery_images: z
    .array(
      z.object({
        url: z.string().trim().min(1).refine(isSafeUrl, "Invalid gallery image URL"),
        alt: z.string().trim().max(200).default(""),
      })
    )
    .max(16)
    .default([]),
  architecture_spec_url: optionalUrlSchema,
  external_url: optionalUrlSchema,
  status: publicationStatusSchema.default("draft"),
  is_featured: z.boolean().default(true),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const serviceInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((val) => (val ? slugify(val) : "")),
  code: z.string().trim().min(1).max(12).default("01"),
  title: z.string().trim().min(2, "Service title is required").max(160),
  short_title: z.string().trim().min(2).max(80),
  service_kind: z.enum(["core", "practice"]).default("core"),
  category: z.string().trim().min(1).max(80).default("Engineering"),
  audience: z.string().trim().min(1).max(80).default("Businesses"),
  accent: z.enum(["electric", "violet", "plum", "misty"]).default("electric"),
  icon_name: z.string().trim().min(1).max(40).default("Code2"),
  headline: optionalTextSchema(300),
  short_description: optionalTextSchema(1000),
  full_description: z
    .string()
    .max(25000)
    .nullable()
    .optional()
    .transform((val) => sanitizeRichHtml(val)),
  highlights: z.array(z.string().trim().min(1).max(160)).max(16).default([]),
  capabilities: z.array(z.string().trim().min(1).max(80)).max(24).default([]),
  image_url: optionalUrlSchema,
  image_alt: z.string().trim().max(240).default(""),
  route_href: optionalUrlSchema,
  status: publicationStatusSchema.default("published"),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const pageContentInputSchema = z.object({
  page_key: z.string().trim().min(1).max(60),
  section_key: z.string().trim().min(1).max(60),
  eyebrow: optionalTextSchema(160),
  title: optionalTextSchema(300),
  subtitle: optionalTextSchema(200),
  body: z
    .string()
    .max(25000)
    .nullable()
    .optional()
    .transform((val) => sanitizeRichHtml(val)),
  meta_json: z.record(z.string(), z.unknown()).default({}),
  status: publicationStatusSchema.default("published"),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const teamMemberInputSchema = z.object({
  name: z.string().trim().min(2, "Member name is required").max(120),
  designation: z.string().trim().min(2, "Designation is required").max(160),
  member_type: z.enum(["founder", "co_partner", "member"]).default("co_partner"),
  statement: z
    .string()
    .max(10000)
    .nullable()
    .optional()
    .transform((val) => sanitizeRichHtml(val)),
  profile_image_url: optionalUrlSchema,
  profile_image_alt: optionalTextSchema(240),
  status: publicationStatusSchema.default("published"),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const careerInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((val) => (val ? slugify(val) : "")),
  title: z.string().trim().min(2, "Role title is required").max(160),
  employment_type: optionalTextSchema(80),
  description: z
    .string()
    .max(15000)
    .nullable()
    .optional()
    .transform((val) => sanitizeRichHtml(val)),
  status: publicationStatusSchema.default("published"),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const companySettingsInputSchema = z.object({
  company_name: z.string().trim().min(2).max(120),
  short_name: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(2).max(200),
  company_description: z.string().trim().min(10).max(1500),
  copyright_text: z.string().trim().min(4).max(200),
  site_url: z.string().trim().url().max(300),
  official_email: z.string().trim().email().max(180),
  contact_number: z.string().trim().min(5).max(40),
  whatsapp_number: z.string().trim().min(5).max(40),
  operating_location: z.string().trim().min(2).max(160),
  track_record_summary: z.string().trim().min(2).max(240),
  contact_description: z.string().trim().min(4).max(500),
  brand_logo_url: optionalUrlSchema,
  brand_dark_logo_url: optionalUrlSchema,
  nav_links: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        href: z.string().trim().min(1).refine(isSafeUrl),
        children: z
          .array(
            z.object({
              label: z.string().trim().min(1).max(80),
              href: z.string().trim().min(1).refine(isSafeUrl),
              description: z.string().trim().max(200).default(""),
            })
          )
          .optional(),
      })
    )
    .max(12),
  footer_columns: z
    .array(
      z.object({
        heading: z.string().trim().min(1).max(60),
        links: z
          .array(
            z.object({
              label: z.string().trim().min(1).max(80),
              href: z.string().trim().min(1).refine(isSafeUrl),
            })
          )
          .max(12),
      })
    )
    .max(6),
});

export const allowedStorageBuckets = [
  "project-images",
  "service-images",
  "leadership-images",
  "website-media",
] as const;

export const allowedImageMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
] as const;
