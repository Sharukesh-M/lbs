import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { careerInputSchema, slugify } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("career_opportunities")
    .select("*")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  if (error) return jsonError(error.message, 500);
  return NextResponse.json({ careers: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = careerInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const computedSlug = input.slug || slugify(input.title);
  if (!computedSlug) return jsonError("Valid slug or role title required", 400);

  const { data, error } = await auth.ctx.supabase
    .from("career_opportunities")
    .insert({
      slug: computedSlug,
      title: input.title,
      employment_type: input.employment_type,
      description: input.description,
      status: input.status,
      display_order: input.display_order,
    })
    .select("*")
    .single();

  if (error) {
    return jsonError(error.message, error.code === "23505" ? 409 : 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "career",
    entity_id: data.id,
    entity_title: data.title,
    action: "create",
  });

  revalidateCmsContent("careers");
  return NextResponse.json({ career: data }, { status: 201 });
}
