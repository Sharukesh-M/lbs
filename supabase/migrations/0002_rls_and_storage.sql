-- Logic Break Solutions CMS — Mandatory Row Level Security & Storage Policies

-- Helper function: strictly verifies authenticated user is the active single administrator
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select (
    auth.uid() is not null
    and exists (
      select 1
      from public.admin_profiles ap
      where ap.id = auth.uid()
        and ap.is_active = true
        and ap.role = 'admin'
    )
  );
$$;

-- Enable RLS on all CMS tables
alter table public.admin_profiles enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.page_content enable row level security;
alter table public.team_members enable row level security;
alter table public.career_opportunities enable row level security;
alter table public.company_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.activity_logs enable row level security;

-- admin_profiles: completely invisible to public visitors; only active admin can read/update own profile
drop policy if exists "Admin read own profile" on public.admin_profiles;
create policy "Admin read own profile"
  on public.admin_profiles for select
  to authenticated
  using (public.is_admin() and id = auth.uid());

drop policy if exists "Admin update own profile" on public.admin_profiles;
create policy "Admin update own profile"
  on public.admin_profiles for update
  to authenticated
  using (public.is_admin() and id = auth.uid())
  with check (public.is_admin() and id = auth.uid() and role = 'admin');

-- projects: public reads published & non-deleted only; admin has full CRUD
drop policy if exists "Public reads published projects" on public.projects;
create policy "Public reads published projects"
  on public.projects for select
  to anon, authenticated
  using ((status = 'published' and deleted_at is null) or public.is_admin());

drop policy if exists "Admin inserts projects" on public.projects;
create policy "Admin inserts projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates projects" on public.projects;
create policy "Admin updates projects"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes projects" on public.projects;
create policy "Admin deletes projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- services: public reads published & non-deleted only; admin has full CRUD
drop policy if exists "Public reads published services" on public.services;
create policy "Public reads published services"
  on public.services for select
  to anon, authenticated
  using ((status = 'published' and deleted_at is null) or public.is_admin());

drop policy if exists "Admin inserts services" on public.services;
create policy "Admin inserts services"
  on public.services for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates services" on public.services;
create policy "Admin updates services"
  on public.services for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes services" on public.services;
create policy "Admin deletes services"
  on public.services for delete
  to authenticated
  using (public.is_admin());

-- page_content: public reads published sections only; admin has full CRUD
drop policy if exists "Public reads published page content" on public.page_content;
create policy "Public reads published page content"
  on public.page_content for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "Admin inserts page content" on public.page_content;
create policy "Admin inserts page content"
  on public.page_content for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates page content" on public.page_content;
create policy "Admin updates page content"
  on public.page_content for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes page content" on public.page_content;
create policy "Admin deletes page content"
  on public.page_content for delete
  to authenticated
  using (public.is_admin());

-- team_members: public reads published & non-deleted only; admin has full CRUD
drop policy if exists "Public reads published team members" on public.team_members;
create policy "Public reads published team members"
  on public.team_members for select
  to anon, authenticated
  using ((status = 'published' and deleted_at is null) or public.is_admin());

drop policy if exists "Admin inserts team members" on public.team_members;
create policy "Admin inserts team members"
  on public.team_members for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates team members" on public.team_members;
create policy "Admin updates team members"
  on public.team_members for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes team members" on public.team_members;
create policy "Admin deletes team members"
  on public.team_members for delete
  to authenticated
  using (public.is_admin());

-- career_opportunities: public reads published & non-deleted only; admin has full CRUD
drop policy if exists "Public reads published careers" on public.career_opportunities;
create policy "Public reads published careers"
  on public.career_opportunities for select
  to anon, authenticated
  using ((status = 'published' and deleted_at is null) or public.is_admin());

drop policy if exists "Admin inserts careers" on public.career_opportunities;
create policy "Admin inserts careers"
  on public.career_opportunities for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates careers" on public.career_opportunities;
create policy "Admin updates careers"
  on public.career_opportunities for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes careers" on public.career_opportunities;
create policy "Admin deletes careers"
  on public.career_opportunities for delete
  to authenticated
  using (public.is_admin());

-- company_settings: public read; admin write
drop policy if exists "Public reads company settings" on public.company_settings;
create policy "Public reads company settings"
  on public.company_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin inserts company settings" on public.company_settings;
create policy "Admin inserts company settings"
  on public.company_settings for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates company settings" on public.company_settings;
create policy "Admin updates company settings"
  on public.company_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- media_assets: public read for rendered assets; admin full CRUD
drop policy if exists "Public reads media assets" on public.media_assets;
create policy "Public reads media assets"
  on public.media_assets for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin inserts media assets" on public.media_assets;
create policy "Admin inserts media assets"
  on public.media_assets for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin updates media assets" on public.media_assets;
create policy "Admin updates media assets"
  on public.media_assets for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes media assets" on public.media_assets;
create policy "Admin deletes media assets"
  on public.media_assets for delete
  to authenticated
  using (public.is_admin());

-- activity_logs: admin only
drop policy if exists "Admin reads activity logs" on public.activity_logs;
create policy "Admin reads activity logs"
  on public.activity_logs for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin writes activity logs" on public.activity_logs;
create policy "Admin writes activity logs"
  on public.activity_logs for insert
  to authenticated
  with check (public.is_admin());

-- Storage Buckets Configuration
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('project-images', 'project-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']),
  ('service-images', 'service-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']),
  ('leadership-images', 'leadership-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']),
  ('website-media', 'website-media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Storage Object RLS Policies
drop policy if exists "Public reads CMS storage buckets" on storage.objects;
create policy "Public reads CMS storage buckets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('project-images', 'service-images', 'leadership-images', 'website-media'));

drop policy if exists "Admin uploads to CMS storage buckets" on storage.objects;
create policy "Admin uploads to CMS storage buckets"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('project-images', 'service-images', 'leadership-images', 'website-media')
    and public.is_admin()
  );

drop policy if exists "Admin updates CMS storage buckets" on storage.objects;
create policy "Admin updates CMS storage buckets"
  on storage.objects for update
  to authenticated
  using (
    bucket_id in ('project-images', 'service-images', 'leadership-images', 'website-media')
    and public.is_admin()
  )
  with check (
    bucket_id in ('project-images', 'service-images', 'leadership-images', 'website-media')
    and public.is_admin()
  );

drop policy if exists "Admin deletes from CMS storage buckets" on storage.objects;
create policy "Admin deletes from CMS storage buckets"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id in ('project-images', 'service-images', 'leadership-images', 'website-media')
    and public.is_admin()
  );
