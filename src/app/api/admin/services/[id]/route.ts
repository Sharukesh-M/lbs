import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { serviceInputSchema, slugify } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const rawBody = (await parseJsonBody(request)) as Record<string, unknown> | null;
  if (!rawBody) return jsonError("Invalid JSON payload", 400);

  if (
    typeof rawBody.status === "string" &&
    Object.keys(rawBody).length === 1 &&
    ["draft", "published", "unpublished"].includes(rawBody.status)
  ) {
    const { data, error } = await auth.ctx.supabase
      .from("services")
      .update({ status: rawBody.status })
      .eq("id", id)
      .select("*")
      .single();

    if (error) return jsonError(error.message, 400);
    await logAdminActivity(auth.ctx, {
      entity_type: "service",
      entity_id: data.id,
      entity_title: data.title,
      action: rawBody.status,
    });
    revalidateCmsContent("services");
    return NextResponse.json({ service: data });
  }

  const parsed = serviceInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const computedSlug = input.slug || slugify(input.title);

  const { data, error } = await auth.ctx.supabase
    .from("services")
    .update({
      slug: computedSlug,
      code: input.code,
      title: input.title,
      short_title: input.short_title,
      service_kind: input.service_kind,
      category: input.category,
      audience: input.audience,
      accent: input.accent,
      icon_name: input.icon_name,
      headline: input.headline,
      short_description: input.short_description,
      full_description: input.full_description,
      highlights: input.highlights,
      capabilities: input.capabilities,
      image_url: input.image_url,
      image_alt: input.image_alt || `${input.title} illustration`,
      route_href: input.route_href,
      status: input.status,
      display_order: input.display_order,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return jsonError(error.message, error.code === "23505" ? 409 : 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "service",
    entity_id: data.id,
    entity_title: data.title,
    action: "update",
  });

  revalidateCmsContent("services");
  return NextResponse.json({ service: data });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { data, error } = await auth.ctx.supabase
    .from("services")
    .update({ deleted_at: new Date().toISOString(), status: "unpublished" })
    .eq("id", id)
    .select("id, title")
    .maybeSingle();

  if (error) return jsonError(error.message, 400);
  if (!data) return jsonError("Service not found", 404);

  await logAdminActivity(auth.ctx, {
    entity_type: "service",
    entity_id: data.id,
    entity_title: data.title,
    action: "delete",
  });

  revalidateCmsContent("services");
  return NextResponse.json({ deleted: true, id: data.id });
}
