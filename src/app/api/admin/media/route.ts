import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import {
  allowedImageMimeTypes,
  allowedStorageBuckets,
  slugify,
} from "@/lib/cms/sanitize";
import { jsonError, logAdminActivity } from "@/lib/cms/api-helpers";
import type { StorageBucketName } from "@/lib/cms/types";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const url = new URL(request.url);
  const bucket = url.searchParams.get("bucket");

  let query = auth.ctx.supabase
    .from("media_assets")
    .select("*")
    .order("created_at", { ascending: false });

  if (bucket && (allowedStorageBuckets as readonly string[]).includes(bucket)) {
    query = query.eq("bucket", bucket);
  }

  const { data, error } = await query;
  if (error) return jsonError(error.message, 500);

  return NextResponse.json({ assets: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const formData = await request.formData();
  const file = formData.get("file");
  const rawBucket = String(formData.get("bucket") || "website-media");
  const altText = String(formData.get("alt_text") || "").trim().slice(0, 240);

  if (!(allowedStorageBuckets as readonly string[]).includes(rawBucket)) {
    return jsonError("Invalid target storage bucket.", 400);
  }
  const bucket = rawBucket as StorageBucketName;

  if (!(file instanceof File)) {
    return jsonError("No image file provided.", 400);
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    return jsonError("File size must be between 1 byte and 10 MB.", 400);
  }

  if (!(allowedImageMimeTypes as readonly string[]).includes(file.type)) {
    return jsonError(
      "Unsupported file type. Allowed formats: JPEG, PNG, WebP, AVIF, SVG.",
      400
    );
  }

  const ext = file.name.includes(".")
    ? file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "png"
    : "png";
  const baseName = slugify(file.name.replace(/\.[^/.]+$/, "")) || "asset";
  const storagePath = `${Date.now()}-${baseName}.${ext}`;

  const buffer = await file.arrayBuffer();
  const { error: uploadError } = await auth.ctx.supabase.storage
    .from(bucket)
    .upload(storagePath, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return jsonError(uploadError.message, 400);
  }

  const {
    data: { publicUrl },
  } = auth.ctx.supabase.storage.from(bucket).getPublicUrl(storagePath);

  const { data: asset, error: dbError } = await auth.ctx.supabase
    .from("media_assets")
    .insert({
      bucket,
      storage_path: storagePath,
      public_url: publicUrl,
      file_name: file.name,
      mime_type: file.type,
      file_size: file.size,
      alt_text: altText || baseName,
    })
    .select("*")
    .single();

  if (dbError) {
    // Cleanup orphan storage object if DB insert fails
    await auth.ctx.supabase.storage.from(bucket).remove([storagePath]);
    return jsonError(dbError.message, 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "media_asset",
    entity_id: asset.id,
    entity_title: `${bucket}/${file.name}`,
    action: "upload",
  });

  return NextResponse.json({ asset }, { status: 201 });
}
