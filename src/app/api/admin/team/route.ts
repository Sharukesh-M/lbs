import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { teamMemberInputSchema } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("team_members")
    .select("*")
    .is("deleted_at", null)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) return jsonError(error.message, 500);
  return NextResponse.json({ members: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = teamMemberInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("team_members")
    .insert({
      name: input.name,
      designation: input.designation,
      member_type: input.member_type,
      statement: input.statement,
      profile_image_url: input.profile_image_url,
      profile_image_alt: input.profile_image_alt || input.name,
      status: input.status,
      display_order: input.display_order,
    })
    .select("*")
    .single();

  if (error) return jsonError(error.message, 400);

  await logAdminActivity(auth.ctx, {
    entity_type: "team_member",
    entity_id: data.id,
    entity_title: data.name,
    action: "create",
  });

  revalidateCmsContent("team");
  return NextResponse.json({ member: data }, { status: 201 });
}
