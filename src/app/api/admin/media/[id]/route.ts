import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { allowedImageMimeTypes } from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";
import type { DbMediaAssetRow } from "@/lib/cms/types";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

async function findAssetReferences(
  supabase: NonNullable<Awaited<ReturnType<typeof requireAdminApi>> & { ok: true }>["ctx"]["supabase"],
  publicUrl: string
): Promise<string[]> {
  const refs: string[] = [];

  const [projectsRes, servicesRes, teamRes, settingsRes] = await Promise.all([
    supabase
      .from("projects")
      .select("title, thumbnail_url, gallery_images, status")
      .is("deleted_at", null),
    supabase
      .from("services")
      .select("title, image_url, status")
      .is("deleted_at", null),
    supabase
      .from("team_members")
      .select("name, profile_image_url, status")
      .is("deleted_at", null),
    supabase
      .from("company_settings")
      .select("brand_logo_url, brand_dark_logo_url")
      .maybeSingle(),
  ]);

  for (const p of projectsRes.data ?? []) {
    const galleryMatch = Array.isArray(p.gallery_images)
      ? p.gallery_images.some((g: { url?: string }) => g?.url === publicUrl)
      : false;
    if (p.thumbnail_url === publicUrl || galleryMatch) {
      refs.push(`Project: ${p.title} (${p.status})`);
    }
  }

  for (const s of servicesRes.data ?? []) {
    if (s.image_url === publicUrl) {
      refs.push(`Service: ${s.title} (${s.status})`);
    }
  }

  for (const t of teamRes.data ?? []) {
    if (t.profile_image_url === publicUrl) {
      refs.push(`Leadership/Team: ${t.name} (${t.status})`);
    }
  }

  if (
    settingsRes.data?.brand_logo_url === publicUrl ||
    settingsRes.data?.brand_dark_logo_url === publicUrl
  ) {
    refs.push("Company Settings: Brand Logo");
  }

  return refs;
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const { data: existing } = await auth.ctx.supabase
    .from("media_assets")
    .select("*")
    .eq("id", id)
    .maybeSingle<DbMediaAssetRow>();

  if (!existing) return jsonError("Media asset not found", 404);

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file");
    const altText = formData.get("alt_text");

    if (file instanceof File) {
      if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
        return jsonError("File size must be <= 10 MB.", 400);
      }
      if (!(allowedImageMimeTypes as readonly string[]).includes(file.type)) {
        return jsonError("Unsupported image format.", 400);
      }

      const buffer = await file.arrayBuffer();
      const { error: uploadError } = await auth.ctx.supabase.storage
        .from(existing.bucket)
        .upload(existing.storage_path, buffer, {
          contentType: file.type,
          upsert: true,
        });

      if (uploadError) return jsonError(uploadError.message, 400);

      const { data: updated, error: updateError } = await auth.ctx.supabase
        .from("media_assets")
        .update({
          file_name: file.name,
          mime_type: file.type,
          file_size: file.size,
          alt_text:
            typeof altText === "string" && altText.trim()
              ? altText.trim().slice(0, 240)
              : existing.alt_text,
        })
        .eq("id", id)
        .select("*")
        .single();

      if (updateError) return jsonError(updateError.message, 400);

      await logAdminActivity(auth.ctx, {
        entity_type: "media_asset",
        entity_id: id,
        entity_title: existing.file_name,
        action: "replace",
      });
      revalidateCmsContent("all");
      return NextResponse.json({ asset: updated });
    }
  }

  let body: { alt_text?: string } = {};
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid payload", 400);
  }

  const { data: updated, error } = await auth.ctx.supabase
    .from("media_assets")
    .update({ alt_text: String(body.alt_text || "").trim().slice(0, 240) })
    .eq("id", id)
    .select("*")
    .single();

  if (error) return jsonError(error.message, 400);
  return NextResponse.json({ asset: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const force = new URL(request.url).searchParams.get("force") === "true";

  const { data: asset } = await auth.ctx.supabase
    .from("media_assets")
    .select("*")
    .eq("id", id)
    .maybeSingle<DbMediaAssetRow>();

  if (!asset) return jsonError("Media asset not found", 404);

  if (!force) {
    const references = await findAssetReferences(auth.ctx.supabase, asset.public_url);
    if (references.length > 0) {
      return NextResponse.json(
        {
          error:
            "This image is currently referenced by content on the website. Confirm force delete to proceed.",
          references,
        },
        { status: 409 }
      );
    }
  }

  const { error: storageError } = await auth.ctx.supabase.storage
    .from(asset.bucket)
    .remove([asset.storage_path]);

  if (storageError) {
    return jsonError(storageError.message, 400);
  }

  const { error: dbError } = await auth.ctx.supabase
    .from("media_assets")
    .delete()
    .eq("id", id);

  if (dbError) return jsonError(dbError.message, 400);

  await logAdminActivity(auth.ctx, {
    entity_type: "media_asset",
    entity_id: asset.id,
    entity_title: asset.file_name,
    action: "delete",
  });

  revalidateCmsContent("all");
  return NextResponse.json({ deleted: true, id });
}
