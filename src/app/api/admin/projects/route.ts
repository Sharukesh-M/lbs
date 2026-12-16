import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { projectInputSchema, slugify } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("projects")
    .select("*")
    .is("deleted_at", null)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    return jsonError(error.message, 500);
  }

  return NextResponse.json({ projects: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = projectInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const computedSlug = input.slug || slugify(input.title);
  if (!computedSlug) {
    return jsonError("A valid project slug or title is required.", 400);
  }

  const { data, error } = await auth.ctx.supabase
    .from("projects")
    .insert({
      number: input.number,
      slug: computedSlug,
      title: input.title,
      category: input.category,
      short_description: input.short_description,
      full_description: input.full_description,
      capabilities: input.capabilities,
      tech_stack: input.tech_stack,
      thumbnail_url: input.thumbnail_url,
      visual_fallback: input.visual_fallback,
      image_alt: input.image_alt || `${input.title} illustration`,
      gallery_images: input.gallery_images,
      architecture_spec_url: input.architecture_spec_url,
      external_url: input.external_url,
      status: input.status,
      is_featured: input.is_featured,
      display_order: input.display_order,
    })
    .select("*")
    .single();

  if (error) {
    return jsonError(error.message, error.code === "23505" ? 409 : 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "project",
    entity_id: data.id,
    entity_title: data.title,
    action: data.status === "published" ? "create_published" : "create_draft",
  });

  revalidateCmsContent("projects");

  return NextResponse.json({ project: data }, { status: 201 });
}
