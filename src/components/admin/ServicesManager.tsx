"use client";

import * as React from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  AdminToastStack,
  ConfirmDeleteModal,
  StatusPill,
  useAdminToasts,
} from "@/components/admin/AdminUi";
import { ImagePickerField } from "@/components/admin/ImagePickerField";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { StringListEditor } from "@/components/admin/StringListEditor";
import type { DbServiceRow, PublicationStatus } from "@/lib/cms/types";

const iconOptions = [
  "Code2",
  "Monitor",
  "Smartphone",
  "BrainCircuit",
  "Bot",
  "Network",
  "GraduationCap",
  "BookOpen",
  "Lightbulb",
  "Palette",
  "Video",
  "Megaphone",
] as const;

interface ServiceFormState {
  id?: string;
  slug: string;
  code: string;
  title: string;
  short_title: string;
  service_kind: "core" | "practice";
  category: string;
  audience: string;
  accent: "electric" | "violet" | "plum" | "misty";
  icon_name: string;
  headline: string;
  short_description: string;
  full_description: string;
  highlights: string[];
  capabilities: string[];
  image_url: string | null;
  image_alt: string;
  route_href: string;
  status: PublicationStatus;
  display_order: number;
}

function emptyServiceForm(order: number): ServiceFormState {
  return {
    slug: "",
    code: String(order).padStart(2, "0"),
    title: "",
    short_title: "",
    service_kind: "core",
    category: "Engineering",
    audience: "Businesses",
    accent: "electric",
    icon_name: "Code2",
    headline: "",
    short_description: "",
    full_description: "",
    highlights: [],
    capabilities: [],
    image_url: null,
    image_alt: "",
    route_href: "/services/software-development",
    status: "published",
    display_order: order,
  };
}

function toServiceForm(row: DbServiceRow): ServiceFormState {
  return {
    id: row.id,
    slug: row.slug,
    code: row.code,
    title: row.title,
    short_title: row.short_title,
    service_kind: row.service_kind,
    category: row.category,
    audience: row.audience,
    accent: row.accent,
    icon_name: row.icon_name,
    headline: row.headline || "",
    short_description: row.short_description || "",
    full_description: row.full_description || "",
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    capabilities: Array.isArray(row.capabilities) ? row.capabilities : [],
    image_url: row.image_url,
    image_alt: row.image_alt || "",
    route_href: row.route_href || "",
    status: row.status,
    display_order: row.display_order,
  };
}

export function ServicesManager({
  initialServices,
}: {
  initialServices: DbServiceRow[];
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [services, setServices] = React.useState<DbServiceRow[]>(initialServices);
  const [tab, setTab] = React.useState<"all" | "core" | "practice">("all");
  const [editing, setEditing] = React.useState<ServiceFormState | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<DbServiceRow | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const visible = React.useMemo(() => {
    if (tab === "all") return services;
    return services.filter((s) => s.service_kind === tab);
  }, [tab, services]);

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      pushToast("error", "Service title is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...editing,
        short_title: editing.short_title.trim() || editing.title.trim(),
        headline: editing.headline || null,
        short_description: editing.short_description || null,
        full_description: editing.full_description || null,
        route_href: editing.route_href || null,
      };
      const isUpdate = Boolean(editing.id);
      const endpoint = isUpdate
        ? `/api/admin/services/${editing.id}`
        : "/api/admin/services";

      const res = await fetch(endpoint, {
        method: isUpdate ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed saving service.");
        return;
      }
      const saved = data.service as DbServiceRow;
      setServices((prev) => {
        const exists = prev.some((s) => s.id === saved.id);
        const next = exists
          ? prev.map((s) => (s.id === saved.id ? saved : s))
          : [...prev, saved];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });
      setEditing(null);
      pushToast("success", `Saved "${saved.title}".`);
    } catch {
      pushToast("error", "Network error saving service.");
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (row: DbServiceRow) => {
    const nextStatus: PublicationStatus =
      row.status === "published" ? "unpublished" : "published";
    try {
      const res = await fetch(`/api/admin/services/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Status update failed.");
        return;
      }
      setServices((prev) =>
        prev.map((s) => (s.id === row.id ? (data.service as DbServiceRow) : s))
      );
      pushToast("success", `"${row.title}" is now ${nextStatus}.`);
    } catch {
      pushToast("error", "Network error updating service.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/services/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Delete failed.");
        return;
      }
      setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      pushToast("success", `Removed "${deleteTarget.title}".`);
      setDeleteTarget(null);
    } catch {
      pushToast("error", "Network error removing service.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
            Capabilities &amp; Practice Areas
          </p>
          <h1 className="mt-1 font-display text-3xl text-gunmetal">
            Services Management
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setEditing(emptyServiceForm(services.length + 1))}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-plum-wine px-4 py-2 text-sm font-medium text-white hover:bg-plum-wine-deep cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          New Service
        </button>
      </header>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: `All (${services.length})` },
            {
              key: "core",
              label: `Core Services (${services.filter((s) => s.service_kind === "core").length})`,
            },
            {
              key: "practice",
              label: `Practice Routes (${services.filter((s) => s.service_kind === "practice").length})`,
            },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`min-h-9 rounded-xl border px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
              tab === item.key
                ? "border-plum-wine bg-plum-wine text-white"
                : "border-border-subtle bg-white text-gunmetal hover:bg-buttercream-soft"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((srv) => (
          <article
            key={srv.id}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-plum-wine">
                    {srv.code}
                  </span>
                  <span className="rounded-full bg-buttercream-soft px-2.5 py-0.5 font-mono text-[10px] uppercase text-gunmetal">
                    {srv.service_kind}
                  </span>
                  <StatusPill status={srv.status} />
                </div>
                <span className="font-mono text-[11px] text-gunmetal-muted">
                  Order: {srv.display_order}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl text-gunmetal">
                {srv.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-sm text-gunmetal-muted">
                {srv.short_description || "Description pending supplied copy."}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => toggleStatus(srv)}
                className="min-h-9 rounded-xl border border-border-subtle px-3 py-1.5 text-xs font-medium text-gunmetal hover:bg-buttercream-soft cursor-pointer"
              >
                {srv.status === "published" ? "Unpublish" : "Publish"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(toServiceForm(srv))}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-buttercream px-3 py-1.5 text-xs font-medium text-plum-wine hover:bg-plum-wine hover:text-white cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(srv)}
                aria-label={`Delete ${srv.title}`}
                className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {editing ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 flex items-center justify-center bg-gunmetal/45 p-3 backdrop-blur-xs sm:p-6"
        >
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4 sm:px-7">
              <h2 className="font-display text-2xl text-gunmetal">
                {editing.id ? "Edit Service" : "Create Service"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Service Title
                  </label>
                  <input
                    type="text"
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-plum-wine"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Short Title
                  </label>
                  <input
                    type="text"
                    value={editing.short_title}
                    onChange={(e) =>
                      setEditing({ ...editing, short_title: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-plum-wine"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Kind
                  </label>
                  <select
                    value={editing.service_kind}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        service_kind: e.target.value as "core" | "practice",
                      })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                  >
                    <option value="core">Core Service</option>
                    <option value="practice">Practice Route</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Icon
                  </label>
                  <select
                    value={editing.icon_name}
                    onChange={(e) =>
                      setEditing({ ...editing, icon_name: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                  >
                    {iconOptions.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Status
                  </label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value as PublicationStatus,
                      })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="unpublished">Unpublished</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editing.display_order}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        display_order: Number(e.target.value) || 0,
                      })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Category
                  </label>
                  <input
                    type="text"
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Code
                  </label>
                  <input
                    type="text"
                    value={editing.code}
                    onChange={(e) =>
                      setEditing({ ...editing, code: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Target Route
                  </label>
                  <input
                    type="text"
                    value={editing.route_href}
                    onChange={(e) =>
                      setEditing({ ...editing, route_href: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editing.short_description}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      short_description: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-border-subtle p-3 text-sm outline-none focus:border-plum-wine"
                />
              </div>

              <RichTextEditor
                id="service-full-description"
                label="Full Overview Description"
                value={editing.full_description}
                onChange={(html) =>
                  setEditing({ ...editing, full_description: html })
                }
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <StringListEditor
                  label="Service Highlights"
                  items={editing.highlights}
                  onChange={(next) =>
                    setEditing({ ...editing, highlights: next })
                  }
                />
                <StringListEditor
                  label="Technical Capabilities"
                  items={editing.capabilities}
                  onChange={(next) =>
                    setEditing({ ...editing, capabilities: next })
                  }
                />
              </div>

              <ImagePickerField
                label="Service Illustration / Image (Supabase Storage: service-images)"
                value={editing.image_url}
                bucket="service-images"
                onChange={(url, alt) =>
                  setEditing({
                    ...editing,
                    image_url: url,
                    image_alt: editing.image_alt || alt || editing.title,
                  })
                }
                onError={(msg) => pushToast("error", msg)}
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-border-subtle bg-buttercream-soft/35 px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="min-h-10 rounded-xl border border-border-subtle bg-white px-4 py-2 text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-plum-wine px-4 py-2 text-xs font-medium text-white hover:bg-plum-wine-deep cursor-pointer disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save Service"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Remove service?"
        description={`"${deleteTarget?.title}" will be removed from active public services.`}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
