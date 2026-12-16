import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { careerInputSchema, slugify } from "@/lib/cms/sanitize";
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
      .from("career_opportunities")
      .update({ status: rawBody.status })
      .eq("id", id)
      .select("*")
      .single();

    if (error) return jsonError(error.message, 400);
    await logAdminActivity(auth.ctx, {
      entity_type: "career",
      entity_id: data.id,
      entity_title: data.title,
      action: rawBody.status,
    });
    revalidateCmsContent("careers");
    return NextResponse.json({ career: data });
  }

  const parsed = careerInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const computedSlug = input.slug || slugify(input.title);

  const { data, error } = await auth.ctx.supabase
    .from("career_opportunities")
    .update({
      slug: computedSlug,
      title: input.title,
      employment_type: input.employment_type,
      description: input.description,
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
    entity_type: "career",
    entity_id: data.id,
    entity_title: data.title,
    action: "update",
  });

  revalidateCmsContent("careers");
  return NextResponse.json({ career: data });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { data, error } = await auth.ctx.supabase
    .from("career_opportunities")
    .update({ deleted_at: new Date().toISOString(), status: "unpublished" })
    .eq("id", id)
    .select("id, title")
    .maybeSingle();

  if (error) return jsonError(error.message, 400);
  if (!data) return jsonError("Career opportunity not found", 404);

  await logAdminActivity(auth.ctx, {
    entity_type: "career",
    entity_id: data.id,
    entity_title: data.title,
    action: "delete",
  });

  revalidateCmsContent("careers");
  return NextResponse.json({ deleted: true, id: data.id });
}
