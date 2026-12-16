import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { pageContentInputSchema } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const url = new URL(request.url);
  const pageKey = url.searchParams.get("page_key");

  let query = auth.ctx.supabase
    .from("page_content")
    .select("*")
    .order("page_key", { ascending: true })
    .order("display_order", { ascending: true });

  if (pageKey) {
    query = query.eq("page_key", pageKey);
  }

  const { data, error } = await query;
  if (error) return jsonError(error.message, 500);

  return NextResponse.json({ sections: data ?? [] });
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = pageContentInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("page_content")
    .upsert(
      {
        page_key: input.page_key,
        section_key: input.section_key,
        eyebrow: input.eyebrow,
        title: input.title,
        subtitle: input.subtitle,
        body: input.body,
        meta_json: input.meta_json,
        status: input.status,
        display_order: input.display_order,
      },
      { onConflict: "page_key,section_key" }
    )
    .select("*")
    .single();

  if (error) return jsonError(error.message, 400);

  await logAdminActivity(auth.ctx, {
    entity_type: "page_content",
    entity_id: data.id,
    entity_title: `${data.page_key} / ${data.section_key}`,
    action: "update",
  });

  revalidateCmsContent("page-content");
  return NextResponse.json({ section: data });
}
