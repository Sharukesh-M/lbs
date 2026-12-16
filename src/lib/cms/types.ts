export type PublicationStatus = "draft" | "published" | "unpublished";

export type ProjectCategoryType = "Web" | "Mobile" | "AI" | "SaaS" | "Creative";

export type StorageBucketName =
  | "project-images"
  | "service-images"
  | "leadership-images"
  | "website-media";

export interface GalleryImageItem {
  url: string;
  alt: string;
}

export interface DbProjectRow {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: ProjectCategoryType;
  short_description: string | null;
  full_description: string | null;
  capabilities: string[];
  tech_stack: string[];
  thumbnail_url: string | null;
  visual_fallback: string;
  image_alt: string;
  gallery_images: GalleryImageItem[];
  architecture_spec_url: string | null;
  external_url: string | null;
  status: PublicationStatus;
  is_featured: boolean;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ServiceOfferingJson {
  title: string;
  iconName: string;
  summary: string;
  deliverables: string[];
}

export interface EngagementStepJson {
  step: string;
  title: string;
  detail: string;
}

export interface DbServiceRow {
  id: string;
  slug: string;
  code: string;
  title: string;
  short_title: string;
  service_kind: "core" | "practice";
  category: string;
  audience: string;
  accent: "electric" | "violet" | "plum" | "misty";
  icon_name: string;
  headline: string | null;
  short_description: string | null;
  full_description: string | null;
  highlights: string[];
  offerings: ServiceOfferingJson[];
  capabilities: string[];
  engagement_steps: EngagementStepJson[];
  image_url: string | null;
  image_alt: string;
  route_href: string | null;
  status: PublicationStatus;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbPageContentRow {
  id: string;
  page_key: string;
  section_key: string;
  eyebrow: string | null;
  title: string | null;
  subtitle: string | null;
  body: string | null;
  meta_json: Record<string, unknown>;
  status: PublicationStatus;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface DbTeamMemberRow {
  id: string;
  name: string;
  designation: string;
  member_type: "founder" | "co_partner" | "member";
  statement: string | null;
  profile_image_url: string | null;
  profile_image_alt: string | null;
  status: PublicationStatus;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbCareerRow {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  employment_type: string | null;
  status: PublicationStatus;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface NavChildJson {
  label: string;
  href: string;
  description: string;
}

export interface NavLinkJson {
  label: string;
  href: string;
  children?: NavChildJson[];
}

export interface FooterColumnJson {
  heading: string;
  links: { label: string; href: string }[];
}

export interface DbCompanySettingsRow {
  id: string;
  company_name: string;
  short_name: string;
  tagline: string;
  company_description: string;
  copyright_text: string;
  site_url: string;
  official_email: string;
  contact_number: string;
  whatsapp_number: string;
  operating_location: string;
  track_record_summary: string;
  contact_description: string;
  brand_logo_url: string | null;
  brand_dark_logo_url: string | null;
  nav_links: NavLinkJson[];
  footer_columns: FooterColumnJson[];
  created_at: string;
  updated_at: string;
}

export interface DbMediaAssetRow {
  id: string;
  bucket: StorageBucketName;
  storage_path: string;
  public_url: string;
  file_name: string;
  mime_type: string;
  file_size: number;
  alt_text: string;
  created_at: string;
  updated_at: string;
}

export interface DbActivityLogRow {
  id: string;
  entity_type: string;
  entity_id: string | null;
  entity_title: string;
  action: string;
  actor_email: string;
  created_at: string;
}
