"use client";

import * as React from "react";
import { FolderOpen, Trash2, Upload } from "lucide-react";
import type { DbMediaAssetRow, StorageBucketName } from "@/lib/cms/types";

interface ImagePickerFieldProps {
  label: string;
  value: string | null;
  bucket: StorageBucketName;
  onChange: (url: string | null, alt?: string) => void;
  onError?: (msg: string) => void;
  onUploaded?: (asset: DbMediaAssetRow) => void;
}

/**
 * Supports direct image upload to Supabase Storage OR picking from Media Library,
 * plus preview & clear/replace controls.
 */
export function ImagePickerField({
  label,
  value,
  bucket,
  onChange,
  onError,
  onUploaded,
}: ImagePickerFieldProps) {
  const [uploading, setUploading] = React.useState(false);
  const [libraryOpen, setLibraryOpen] = React.useState(false);
  const [assets, setAssets] = React.useState<DbMediaAssetRow[]>([]);
  const [loadingLibrary, setLoadingLibrary] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const openLibrary = async () => {
    setLibraryOpen(true);
    setLoadingLibrary(true);
    try {
      const res = await fetch("/api/admin/media");
      const data = await res.json();
      if (res.ok && Array.isArray(data.assets)) {
        setAssets(data.assets);
      }
    } catch {
      onError?.("Failed loading media library");
    } finally {
      setLoadingLibrary(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("bucket", bucket);
      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        onError?.(data.error || "Upload failed");
        return;
      }
      onChange(data.asset.public_url, data.asset.alt_text);
      onUploaded?.(data.asset);
    } catch {
      onError?.("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-gunmetal">
        {label}
      </label>

      <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-buttercream-soft/35 p-3.5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-white">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Selected asset preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="font-mono text-[10px] text-gunmetal-muted">
              No image
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-plum-wine px-3 py-1.5 text-xs font-medium text-white hover:bg-plum-wine-deep cursor-pointer disabled:opacity-50"
          >
            <Upload className="h-3.5 w-3.5" />
            {uploading ? "Uploading..." : value ? "Replace Upload" : "Upload Image"}
          </button>

          <button
            type="button"
            onClick={openLibrary}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border-subtle bg-white px-3 py-1.5 text-xs font-medium text-gunmetal hover:bg-buttercream-soft cursor-pointer"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            Choose from Library
          </button>

          {value ? (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      {libraryOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gunmetal/45 p-4 backdrop-blur-xs"
        >
          <div className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
              <h3 className="font-display text-xl text-gunmetal">
                Select Media Asset
              </h3>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="rounded-lg border border-border-subtle px-3 py-1 text-xs font-medium text-gunmetal cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {loadingLibrary ? (
                <p className="text-sm text-gunmetal-muted">Loading library...</p>
              ) : assets.length === 0 ? (
                <p className="text-sm text-gunmetal-muted">
                  No uploaded assets yet. Upload an image directly to populate your Supabase Media Library.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {assets.map((asset) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => {
                        onChange(asset.public_url, asset.alt_text);
                        setLibraryOpen(false);
                      }}
                      className="group overflow-hidden rounded-xl border border-border-subtle bg-buttercream-soft/30 text-left hover:border-plum-wine cursor-pointer"
                    >
                      <div className="aspect-4/3 w-full overflow-hidden bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset.public_url}
                          alt={asset.alt_text || asset.file_name}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <div className="p-2">
                        <p className="truncate text-xs font-medium text-gunmetal">
                          {asset.file_name}
                        </p>
                        <p className="font-mono text-[10px] text-gunmetal-muted">
                          {asset.bucket}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
