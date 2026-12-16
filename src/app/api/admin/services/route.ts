import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { serviceInputSchema, slugify } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("services")
    .select("*")
    .is("deleted_at", null)
    .order("service_kind", { ascending: true })
    .order("display_order", { ascending: true });

  if (error) return jsonError(error.message, 500);
  return NextResponse.json({ services: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = serviceInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const computedSlug = input.slug || slugify(input.title);
  if (!computedSlug) return jsonError("Valid slug or title required", 400);

  const { data, error } = await auth.ctx.supabase
    .from("services")
    .insert({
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
      route_href: input.route_href || `/services/${computedSlug}`,
      status: input.status,
      display_order: input.display_order,
    })
    .select("*")
    .single();

  if (error) {
    return jsonError(error.message, error.code === "23505" ? 409 : 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "service",
    entity_id: data.id,
    entity_title: data.title,
    action: "create",
  });

  revalidateCmsContent("services");
  return NextResponse.json({ service: data }, { status: 201 });
}
