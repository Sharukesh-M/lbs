import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { companySettingsInputSchema } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.ctx.supabase
    .from("company_settings")
    .select("*")
    .maybeSingle();

  if (error) return jsonError(error.message, 500);
  return NextResponse.json({ settings: data });
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = companySettingsInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Validation failed", 400, parsed.error.flatten());
  }

  const input = parsed.data;
  const { data, error } = await auth.ctx.supabase
    .from("company_settings")
    .upsert(
      {
        singleton_guard: true,
        company_name: input.company_name,
        short_name: input.short_name,
        tagline: input.tagline,
        company_description: input.company_description,
        copyright_text: input.copyright_text,
        site_url: input.site_url,
        official_email: input.official_email,
        contact_number: input.contact_number,
        whatsapp_number: input.whatsapp_number,
        operating_location: input.operating_location,
        track_record_summary: input.track_record_summary,
        contact_description: input.contact_description,
        brand_logo_url: input.brand_logo_url,
        brand_dark_logo_url: input.brand_dark_logo_url,
        nav_links: input.nav_links,
        footer_columns: input.footer_columns,
      },
      { onConflict: "singleton_guard" }
    )
    .select("*")
    .single();

  if (error) return jsonError(error.message, 400);

  await logAdminActivity(auth.ctx, {
    entity_type: "company_settings",
    entity_id: data.id,
    entity_title: "Company, Contact & Footer Settings",
    action: "update",
  });

  revalidateCmsContent("settings");
  revalidateCmsContent("page-content");

  return NextResponse.json({ settings: data });
}
