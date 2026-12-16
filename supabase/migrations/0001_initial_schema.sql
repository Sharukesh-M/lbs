-- Logic Break Solutions CMS — Initial Normalized PostgreSQL Schema
-- Execute via Supabase SQL Editor or `supabase db push`

create extension if not exists "pgcrypto";

-- Automatic `updated_at` timestamp trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Single Authorized Administrator Profile
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default 'Administrator',
  role text not null default 'admin' check (role = 'admin'),
  is_active boolean not null default true,
  singleton_guard boolean not null default true unique check (singleton_guard = true),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_admin_profiles_updated_at on public.admin_profiles;
create trigger trg_admin_profiles_updated_at
before update on public.admin_profiles
for each row execute function public.set_updated_at();

-- 2. Projects & Case Studies
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  number text not null default '01',
  slug text not null unique,
  title text not null,
  category text not null check (category in ('Web', 'Mobile', 'AI', 'SaaS', 'Creative')),
  short_description text,
  full_description text,
  capabilities jsonb not null default '[]'::jsonb,
  tech_stack jsonb not null default '[]'::jsonb,
  thumbnail_url text,
  visual_fallback text not null default '/images/illustrations/ai-automation.svg',
  image_alt text not null default '',
  gallery_images jsonb not null default '[]'::jsonb,
  architecture_spec_url text,
  external_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'unpublished')),
  is_featured boolean not null default true,
  display_order integer not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_public_listing
  on public.projects (status, deleted_at, display_order);
create index if not exists idx_projects_category
  on public.projects (category);

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

-- 3. Services (both Core 6 items and 4 Practice Route breakdowns)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null default '01',
  title text not null,
  short_title text not null,
  service_kind text not null default 'practice' check (service_kind in ('core', 'practice')),
  category text not null default 'Engineering',
  audience text not null default 'Businesses',
  accent text not null default 'electric' check (accent in ('electric', 'violet', 'plum', 'misty')),
  icon_name text not null default 'Code2',
  headline text,
  short_description text,
  full_description text,
  highlights jsonb not null default '[]'::jsonb,
  offerings jsonb not null default '[]'::jsonb,
  capabilities jsonb not null default '[]'::jsonb,
  engagement_steps jsonb not null default '[]'::jsonb,
  image_url text,
  image_alt text not null default '',
  route_href text,
  status text not null default 'published' check (status in ('draft', 'published', 'unpublished')),
  display_order integer not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_listing
  on public.services (service_kind, status, deleted_at, display_order);

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
before update on public.services
for each row execute function public.set_updated_at();

-- 4. Website Page Content (Home, About, Industries, Insights, Contact, Careers sections)
create table if not exists public.page_content (
  id uuid primary key default gen_random_uuid(),
  page_key text not null,
  section_key text not null,
  eyebrow text,
  title text,
  subtitle text,
  body text,
  meta_json jsonb not null default '{}'::jsonb,
  status text not null default 'published' check (status in ('draft', 'published', 'unpublished')),
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (page_key, section_key)
);

create index if not exists idx_page_content_lookup
  on public.page_content (page_key, status, display_order);

drop trigger if exists trg_page_content_updated_at on public.page_content;
create trigger trg_page_content_updated_at
before update on public.page_content
for each row execute function public.set_updated_at();

-- 5. Leadership & Co-Partners
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  designation text not null,
  member_type text not null default 'co_partner' check (member_type in ('founder', 'co_partner', 'member')),
  statement text,
  profile_image_url text,
  profile_image_alt text,
  status text not null default 'published' check (status in ('draft', 'published', 'unpublished')),
  display_order integer not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_team_members_listing
  on public.team_members (status, deleted_at, display_order);

drop trigger if exists trg_team_members_updated_at on public.team_members;
create trigger trg_team_members_updated_at
before update on public.team_members
for each row execute function public.set_updated_at();

-- 6. Career Opportunities
create table if not exists public.career_opportunities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  employment_type text,
  status text not null default 'published' check (status in ('draft', 'published', 'unpublished')),
  display_order integer not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_careers_listing
  on public.career_opportunities (status, deleted_at, display_order);

drop trigger if exists trg_career_opportunities_updated_at on public.career_opportunities;
create trigger trg_career_opportunities_updated_at
before update on public.career_opportunities
for each row execute function public.set_updated_at();

-- 7. Singleton Company, Contact, Navigation & Footer Settings
create table if not exists public.company_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_guard boolean not null default true unique check (singleton_guard = true),
  company_name text not null,
  short_name text not null,
  tagline text not null,
  company_description text not null,
  copyright_text text not null,
  site_url text not null,
  official_email text not null,
  contact_number text not null,
  whatsapp_number text not null,
  operating_location text not null,
  track_record_summary text not null,
  contact_description text not null,
  brand_logo_url text,
  brand_dark_logo_url text,
  nav_links jsonb not null default '[]'::jsonb,
  footer_columns jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_company_settings_updated_at on public.company_settings;
create trigger trg_company_settings_updated_at
before update on public.company_settings
for each row execute function public.set_updated_at();

-- 8. Media Library Metadata
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  bucket text not null check (bucket in ('project-images', 'service-images', 'leadership-images', 'website-media')),
  storage_path text not null unique,
  public_url text not null,
  file_name text not null,
  mime_type text not null,
  file_size bigint not null default 0,
  alt_text text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_media_assets_bucket_created
  on public.media_assets (bucket, created_at desc);

drop trigger if exists trg_media_assets_updated_at on public.media_assets;
create trigger trg_media_assets_updated_at
before update on public.media_assets
for each row execute function public.set_updated_at();

-- 9. Recent Content Activity Log (for Admin Dashboard)
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id text,
  entity_title text not null,
  action text not null,
  actor_email text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_activity_logs_created
  on public.activity_logs (created_at desc);
