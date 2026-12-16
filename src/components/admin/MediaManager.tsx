"use client";

import * as React from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  Eye,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  AdminToastStack,
  useAdminToasts,
} from "@/components/admin/AdminUi";
import type { DbMediaAssetRow, StorageBucketName } from "@/lib/cms/types";

const buckets: readonly StorageBucketName[] = [
  "project-images",
  "service-images",
  "leadership-images",
  "website-media",
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaManager({
  initialAssets,
}: {
  initialAssets: DbMediaAssetRow[];
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [assets, setAssets] = React.useState<DbMediaAssetRow[]>(initialAssets);
  const [bucketFilter, setBucketFilter] = React.useState<"all" | StorageBucketName>("all");
  const [uploadBucket, setUploadBucket] = React.useState<StorageBucketName>("project-images");
  const [uploadAlt, setUploadAlt] = React.useState("");
  const [uploading, setUploading] = React.useState(false);
  const [previewAsset, setPreviewAsset] = React.useState<DbMediaAssetRow | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [deleteState, setDeleteState] = React.useState<{
    asset: DbMediaAssetRow;
    references: string[];
    busy: boolean;
  } | null>(null);

  const uploadInputRef = React.useRef<HTMLInputElement | null>(null);
  const replaceInputRef = React.useRef<HTMLInputElement | null>(null);
  const [replacingId, setReplacingId] = React.useState<string | null>(null);

  const visible = React.useMemo(() => {
    if (bucketFilter === "all") return assets;
    return assets.filter((a) => a.bucket === bucketFilter);
  }, [assets, bucketFilter]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", uploadBucket);
      fd.append("alt_text", uploadAlt);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Upload failed.");
        return;
      }
      setAssets((prev) => [data.asset as DbMediaAssetRow, ...prev]);
      setUploadAlt("");
      pushToast("success", `Uploaded "${file.name}" to ${uploadBucket}.`);
    } catch {
      pushToast("error", "Network error uploading file.");
    } finally {
      setUploading(false);
      if (uploadInputRef.current) uploadInputRef.current.value = "";
    }
  };

  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !replacingId) return;
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`/api/admin/media/${replacingId}`, {
        method: "PATCH",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Replace failed.");
        return;
      }
      const updated = data.asset as DbMediaAssetRow;
      setAssets((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
      if (previewAsset?.id === updated.id) setPreviewAsset(updated);
      pushToast("success", `Replaced "${updated.file_name}".`);
    } catch {
      pushToast("error", "Network error replacing file.");
    } finally {
      setReplacingId(null);
      if (replaceInputRef.current) replaceInputRef.current.value = "";
    }
  };

  const handleDelete = async (force = false) => {
    if (!deleteState) return;
    setDeleteState((prev) => (prev ? { ...prev, busy: true } : null));
    try {
      const res = await fetch(
        `/api/admin/media/${deleteState.asset.id}${force ? "?force=true" : ""}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (res.status === 409 && Array.isArray(data.references)) {
        setDeleteState((prev) =>
          prev
            ? { ...prev, busy: false, references: data.references as string[] }
            : null
        );
        return;
      }
      if (!res.ok) {
        pushToast("error", data.error || "Failed deleting asset.");
        setDeleteState((prev) => (prev ? { ...prev, busy: false } : null));
        return;
      }
      setAssets((prev) => prev.filter((a) => a.id !== deleteState.asset.id));
      pushToast("success", `Deleted "${deleteState.asset.file_name}".`);
      setDeleteState(null);
    } catch {
      pushToast("error", "Network error deleting image.");
      setDeleteState((prev) => (prev ? { ...prev, busy: false } : null));
    }
  };

  const copyUrl = async (asset: DbMediaAssetRow) => {
    await navigator.clipboard.writeText(asset.public_url);
    setCopiedId(asset.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
          Supabase Storage Buckets
        </p>
        <h1 className="mt-1 font-display text-3xl text-gunmetal">
          Media Library
        </h1>
      </header>

      {/* Upload Toolbar */}
      <section className="rounded-2xl border border-border-subtle bg-white p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-3">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
              Target Bucket
            </label>
            <select
              value={uploadBucket}
              onChange={(e) =>
                setUploadBucket(e.target.value as StorageBucketName)
              }
              className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
            >
              {buckets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-6">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
              Alt Text Description
            </label>
            <input
              type="text"
              value={uploadAlt}
              onChange={(e) => setUploadAlt(e.target.value)}
              placeholder="Descriptive alt text for SEO & accessibility"
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <input
              ref={uploadInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
              onChange={handleUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => uploadInputRef.current?.click()}
              className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-plum-wine px-4 text-sm font-medium text-white hover:bg-plum-wine-deep cursor-pointer disabled:opacity-50"
            >
              <Upload className="h-4 w-4" />
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>
        </div>
      </section>

      {/* Bucket Filter */}
      <div className="flex flex-wrap gap-2">
        {(["all", ...buckets] as const).map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBucketFilter(b)}
            className={`min-h-9 rounded-xl border px-3 py-1.5 font-mono text-xs cursor-pointer ${
              bucketFilter === b
                ? "border-plum-wine bg-plum-wine text-white"
                : "border-border-subtle bg-white text-gunmetal hover:bg-buttercream-soft"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      <input
        ref={replaceInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
        onChange={handleReplaceFile}
        className="hidden"
      />

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-white p-8 text-center text-sm text-gunmetal-muted">
          No images uploaded to this bucket yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((asset) => (
            <article
              key={asset.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white"
            >
              <div className="aspect-16/10 w-full overflow-hidden bg-buttercream-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.public_url}
                  alt={asset.alt_text || asset.file_name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-misty-soft px-2.5 py-0.5 font-mono text-[10px] text-gunmetal">
                      {asset.bucket}
                    </span>
                    <span className="font-mono text-[10px] text-gunmetal-muted">
                      {formatBytes(asset.file_size)}
                    </span>
                  </div>
                  <p className="mt-2 truncate text-sm font-medium text-gunmetal">
                    {asset.file_name}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-gunmetal-muted">
                    {asset.mime_type}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3">
                  <button
                    type="button"
                    onClick={() => setPreviewAsset(asset)}
                    aria-label="Preview asset"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle px-2.5 text-xs cursor-pointer hover:bg-buttercream-soft"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => copyUrl(asset)}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle px-2.5 text-xs cursor-pointer hover:bg-buttercream-soft"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReplacingId(asset.id);
                      replaceInputRef.current?.click();
                    }}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-border-subtle px-2.5 text-xs cursor-pointer hover:bg-buttercream-soft"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteState({ asset, references: [], busy: false })
                    }
                    aria-label="Delete asset"
                    className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {previewAsset ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gunmetal/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
              <p className="truncate font-display text-xl text-gunmetal">
                {previewAsset.file_name}
              </p>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-buttercream-soft/45 p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewAsset.public_url}
                alt={previewAsset.alt_text || previewAsset.file_name}
                className="mx-auto max-h-[55vh] rounded-xl object-contain"
              />
            </div>
            <div className="space-y-1 p-5 font-mono text-xs text-gunmetal-muted">
              <p>Bucket: {previewAsset.bucket}</p>
              <p>Type: {previewAsset.mime_type} · {formatBytes(previewAsset.file_size)}</p>
              <p className="break-all">URL: {previewAsset.public_url}</p>
            </div>
          </div>
        </div>
      ) : null}

      {deleteState ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gunmetal/45 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-border-subtle bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl text-gunmetal">
                  {deleteState.references.length > 0
                    ? "Image is in use on the website"
                    : "Delete image?"}
                </h3>
                {deleteState.references.length > 0 ? (
                  <div className="mt-2 space-y-2 text-sm text-gunmetal-muted">
                    <p>
                      This asset is referenced by the following records. Deleting
                      it will break those images:
                    </p>
                    <ul className="list-disc pl-4 font-mono text-xs text-red-700">
                      {deleteState.references.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="mt-1.5 text-sm text-gunmetal-muted">
                    Delete &ldquo;{deleteState.asset.file_name}&rdquo; permanently from
                    Supabase Storage?
                  </p>
                )}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                disabled={deleteState.busy}
                onClick={() => setDeleteState(null)}
                className="min-h-10 rounded-xl border border-border-subtle px-4 py-2 text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteState.busy}
                onClick={() => handleDelete(deleteState.references.length > 0)}
                className="min-h-10 rounded-xl bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700 cursor-pointer disabled:opacity-50"
              >
                {deleteState.busy
                  ? "Deleting..."
                  : deleteState.references.length > 0
                    ? "Force Delete Anyway"
                    : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
