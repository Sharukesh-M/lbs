import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { projectInputSchema, slugify } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { data, error } = await auth.ctx.supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) return jsonError(error.message, 500);
  if (!data) return jsonError("Project not found", 404);

  return NextResponse.json({ project: data });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const rawBody = (await parseJsonBody(request)) as Record<string, unknown> | null;
  if (!rawBody) return jsonError("Invalid JSON request body", 400);

  // Restore from soft-deleted state if requested
  if (rawBody.restore === true) {
    const { data, error } = await auth.ctx.supabase
      .from("projects")
      .update({ deleted_at: null })
      .eq("id", id)
      .select("*")
      .single();

    if (error) return jsonError(error.message, 400);
    await logAdminActivity(auth.ctx, {
      entity_type: "project",
      entity_id: data.id,
      entity_title: data.title,
      action: "restore",
    });
    revalidateCmsContent("projects");
    return NextResponse.json({ project: data });
  }

  // Status-only quick publish/unpublish toggle
  if (
    typeof rawBody.status === "string" &&
    Object.keys(rawBody).length === 1 &&
    ["draft", "published", "unpublished"].includes(rawBody.status)
  ) {
    const { data, error } = await auth.ctx.supabase
      .from("projects")
      .update({ status: rawBody.status })
      .eq("id", id)
      .select("*")
      .single();

    if (error) return jsonError(error.message, 400);
    await logAdminActivity(auth.ctx, {
      entity_type: "project",
      entity_id: data.id,
      entity_title: data.title,
      action: rawBody.status,
    });
    revalidateCmsContent("projects");
    return NextResponse.json({ project: data });
  }

  const parsed = projectInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const computedSlug = input.slug || slugify(input.title);

  const { data, error } = await auth.ctx.supabase
    .from("projects")
    .update({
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
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return jsonError(error.message, error.code === "23505" ? 409 : 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "project",
    entity_id: data.id,
    entity_title: data.title,
    action: "update",
  });

  revalidateCmsContent("projects");

  return NextResponse.json({ project: data });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const url = new URL(request.url);
  const permanent = url.searchParams.get("permanent") === "true";

  if (permanent) {
    const { data, error } = await auth.ctx.supabase
      .from("projects")
      .delete()
      .eq("id", id)
      .select("id, title")
      .maybeSingle();

    if (error) return jsonError(error.message, 400);
    if (!data) return jsonError("Project not found", 404);

    await logAdminActivity(auth.ctx, {
      entity_type: "project",
      entity_id: data.id,
      entity_title: data.title,
      action: "delete_permanent",
    });
    revalidateCmsContent("projects");
    return NextResponse.json({ deleted: true, id: data.id });
  }

  // Recoverable soft delete by default
  const { data, error } = await auth.ctx.supabase
    .from("projects")
    .update({ deleted_at: new Date().toISOString(), status: "unpublished" })
    .eq("id", id)
    .select("id, title")
    .maybeSingle();

  if (error) return jsonError(error.message, 400);
  if (!data) return jsonError("Project not found", 404);

  await logAdminActivity(auth.ctx, {
    entity_type: "project",
    entity_id: data.id,
    entity_title: data.title,
    action: "soft_delete",
  });

  revalidateCmsContent("projects");
  return NextResponse.json({ deleted: true, recoverable: true, id: data.id });
}
