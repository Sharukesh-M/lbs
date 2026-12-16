import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { teamMemberInputSchema } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const rawBody = await parseJsonBody(request);
  const parsed = teamMemberInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("team_members")
    .update({
      name: input.name,
      designation: input.designation,
      member_type: input.member_type,
      statement: input.statement,
      profile_image_url: input.profile_image_url,
      profile_image_alt: input.profile_image_alt || input.name,
      status: input.status,
      display_order: input.display_order,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) return jsonError(error.message, 400);

  await logAdminActivity(auth.ctx, {
    entity_type: "team_member",
    entity_id: data.id,
    entity_title: data.name,
    action: "update",
  });

  revalidateCmsContent("team");
  return NextResponse.json({ member: data });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { data, error } = await auth.ctx.supabase
    .from("team_members")
    .update({ deleted_at: new Date().toISOString(), status: "unpublished" })
    .eq("id", id)
    .select("id, name")
    .maybeSingle();

  if (error) return jsonError(error.message, 400);
  if (!data) return jsonError("Team member not found", 404);

  await logAdminActivity(auth.ctx, {
    entity_type: "team_member",
    entity_id: data.id,
    entity_title: data.name,
    action: "delete",
  });

  revalidateCmsContent("team");
  return NextResponse.json({ deleted: true, id: data.id });
}
