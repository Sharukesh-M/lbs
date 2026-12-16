"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  GripVertical,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  AdminToastStack,
  ConfirmDeleteModal,
  StatusPill,
  useAdminToasts,
} from "@/components/admin/AdminUi";
import { ImagePickerField } from "@/components/admin/ImagePickerField";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { StringListEditor } from "@/components/admin/StringListEditor";
import type {
  DbProjectRow,
  GalleryImageItem,
  ProjectCategoryType,
  PublicationStatus,
} from "@/lib/cms/types";

interface ProjectFormState {
  id?: string;
  number: string;
  slug: string;
  title: string;
  category: ProjectCategoryType;
  short_description: string;
  full_description: string;
  capabilities: string[];
  tech_stack: string[];
  thumbnail_url: string | null;
  visual_fallback: string;
  image_alt: string;
  gallery_images: GalleryImageItem[];
  architecture_spec_url: string;
  external_url: string;
  status: PublicationStatus;
  is_featured: boolean;
  display_order: number;
}

const categories: ProjectCategoryType[] = [
  "AI",
  "SaaS",
  "Mobile",
  "Web",
  "Creative",
];

function createEmptyForm(nextIndex: number): ProjectFormState {
  return {
    number: String(nextIndex).padStart(2, "0"),
    slug: "",
    title: "",
    category: "AI",
    short_description: "",
    full_description: "",
    capabilities: [],
    tech_stack: [],
    thumbnail_url: null,
    visual_fallback: "/images/illustrations/ai-automation.svg",
    image_alt: "",
    gallery_images: [],
    architecture_spec_url: "",
    external_url: "",
    status: "draft",
    is_featured: true,
    display_order: nextIndex,
  };
}

function rowToForm(row: DbProjectRow): ProjectFormState {
  return {
    id: row.id,
    number: row.number,
    slug: row.slug,
    title: row.title,
    category: row.category,
    short_description: row.short_description || "",
    full_description: row.full_description || "",
    capabilities: Array.isArray(row.capabilities) ? row.capabilities : [],
    tech_stack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    thumbnail_url: row.thumbnail_url,
    visual_fallback:
      row.visual_fallback || "/images/illustrations/ai-automation.svg",
    image_alt: row.image_alt || "",
    gallery_images: Array.isArray(row.gallery_images) ? row.gallery_images : [],
    architecture_spec_url: row.architecture_spec_url || "",
    external_url: row.external_url || "",
    status: row.status,
    is_featured: row.is_featured,
    display_order: row.display_order,
  };
}

export function ProjectsManager({
  initialProjects,
  initialTrash,
}: {
  initialProjects: DbProjectRow[];
  initialTrash: DbProjectRow[];
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [projects, setProjects] = React.useState<DbProjectRow[]>(initialProjects);
  const [trash, setTrash] = React.useState<DbProjectRow[]>(initialTrash);
  const [filter, setFilter] = React.useState<
    "all" | PublicationStatus | "trash"
  >("all");
  const [editing, setEditing] = React.useState<ProjectFormState | null>(null);
  const [previewProject, setPreviewProject] =
    React.useState<ProjectFormState | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<{
    row: DbProjectRow;
    permanent: boolean;
  } | null>(null);
  const [deleting, setDeleting] = React.useState(false);
  const [dragId, setDragId] = React.useState<string | null>(null);

  const displayed = React.useMemo(() => {
    if (filter === "trash") return trash;
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [filter, projects, trash]);

  const handleSave = async (overrideStatus?: PublicationStatus) => {
    if (!editing) return;
    if (!editing.title.trim()) {
      pushToast("error", "Project title is required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...editing,
        status: overrideStatus ?? editing.status,
        short_description: editing.short_description || null,
        full_description: editing.full_description || null,
        architecture_spec_url: editing.architecture_spec_url || null,
        external_url: editing.external_url || null,
      };

      const isUpdate = Boolean(editing.id);
      const endpoint = isUpdate
        ? `/api/admin/projects/${editing.id}`
        : "/api/admin/projects";
      const res = await fetch(endpoint, {
        method: isUpdate ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed saving project.");
        return;
      }

      const saved = data.project as DbProjectRow;
      setProjects((prev) => {
        const exists = prev.some((p) => p.id === saved.id);
        const next = exists
          ? prev.map((p) => (p.id === saved.id ? saved : p))
          : [...prev, saved];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });
      setEditing(null);
      pushToast(
        "success",
        isUpdate ? `Updated "${saved.title}".` : `Created "${saved.title}".`
      );
    } catch {
      pushToast("error", "Network error while saving project.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (
    row: DbProjectRow,
    nextStatus: PublicationStatus
  ) => {
    try {
      const res = await fetch(`/api/admin/projects/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed updating status.");
        return;
      }
      setProjects((prev) =>
        prev.map((p) => (p.id === row.id ? (data.project as DbProjectRow) : p))
      );
      pushToast("success", `"${row.title}" marked as ${nextStatus}.`);
    } catch {
      pushToast("error", "Network error updating status.");
    }
  };

  const persistReorder = async (nextList: DbProjectRow[]) => {
    const updated = nextList.map((item, idx) => ({
      ...item,
      display_order: idx + 1,
    }));
    setProjects(updated);
    try {
      const res = await fetch("/api/admin/projects/reorder", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: updated.map((p) => ({ id: p.id, display_order: p.display_order })),
        }),
      });
      if (!res.ok) {
        pushToast("error", "Failed persisting project order.");
      } else {
        pushToast("success", "Project display order updated.");
      }
    } catch {
      pushToast("error", "Network error while reordering.");
    }
  };

  const moveRow = (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const copy = [...projects];
    [copy[index], copy[targetIdx]] = [copy[targetIdx], copy[index]];
    void persistReorder(copy);
  };

  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const fromIdx = projects.findIndex((p) => p.id === dragId);
    const toIdx = projects.findIndex((p) => p.id === targetId);
    setDragId(null);
    if (fromIdx < 0 || toIdx < 0) return;
    const copy = [...projects];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    void persistReorder(copy);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const { row, permanent } = deleteTarget;
      const endpoint = permanent
        ? `/api/admin/projects/${row.id}?permanent=true`
        : `/api/admin/projects/${row.id}`;
      const res = await fetch(endpoint, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Delete failed.");
        return;
      }

      if (permanent) {
        setTrash((prev) => prev.filter((p) => p.id !== row.id));
        pushToast("success", `Permanently deleted "${row.title}".`);
      } else {
        setProjects((prev) => prev.filter((p) => p.id !== row.id));
        setTrash((prev) => [
          { ...row, deleted_at: new Date().toISOString(), status: "unpublished" },
          ...prev,
        ]);
        pushToast("success", `Moved "${row.title}" to Trash.`);
      }
      setDeleteTarget(null);
    } catch {
      pushToast("error", "Network error deleting project.");
    } finally {
      setDeleting(false);
    }
  };

  const handleRestore = async (row: DbProjectRow) => {
    try {
      const res = await fetch(`/api/admin/projects/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restore: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed restoring project.");
        return;
      }
      const restored = data.project as DbProjectRow;
      setTrash((prev) => prev.filter((p) => p.id !== row.id));
      setProjects((prev) =>
        [...prev, restored].sort((a, b) => a.display_order - b.display_order)
      );
      pushToast("success", `Restored "${row.title}" as unpublished.`);
    } catch {
      pushToast("error", "Network error restoring project.");
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
            Portfolio CMS
          </p>
          <h1 className="mt-1 font-display text-3xl text-gunmetal">
            Projects &amp; Case Studies
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setEditing(createEmptyForm(projects.length + 1))}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-plum-wine px-4 py-2 text-sm font-medium text-white hover:bg-plum-wine-deep cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          New Project
        </button>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: `All (${projects.length})` },
            {
              key: "published",
              label: `Published (${projects.filter((p) => p.status === "published").length})`,
            },
            {
              key: "draft",
              label: `Drafts (${projects.filter((p) => p.status === "draft").length})`,
            },
            {
              key: "unpublished",
              label: `Unpublished (${projects.filter((p) => p.status === "unpublished").length})`,
            },
            { key: "trash", label: `Trash (${trash.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`min-h-9 rounded-xl border px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
              filter === tab.key
                ? "border-plum-wine bg-plum-wine text-white"
                : "border-border-subtle bg-white text-gunmetal hover:bg-buttercream-soft"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects Table / List */}
      <div className="space-y-3">
        {displayed.length === 0 ? (
          <div className="rounded-2xl border border-border-subtle bg-white p-8 text-center text-sm text-gunmetal-muted">
            No projects in this view.
          </div>
        ) : (
          displayed.map((project, idx) => (
            <div
              key={project.id}
              draggable={filter === "all"}
              onDragStart={() => setDragId(project.id)}
              onDragOver={(e) => {
                if (filter === "all") e.preventDefault();
              }}
              onDrop={() => {
                if (filter === "all") handleDrop(project.id);
              }}
              className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                {filter === "all" ? (
                  <span
                    title="Drag to reorder"
                    className="mt-1 hidden cursor-grab text-gunmetal-muted sm:inline-flex"
                  >
                    <GripVertical className="h-4 w-4" />
                  </span>
                ) : null}

                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-buttercream-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.thumbnail_url || project.visual_fallback}
                    alt={project.image_alt || project.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-plum-wine">
                      #{project.number}
                    </span>
                    <StatusPill status={project.status} />
                    <span className="rounded-full bg-misty-soft px-2.5 py-0.5 font-mono text-[10px] text-gunmetal">
                      {project.category}
                    </span>
                  </div>
                  <h2 className="truncate font-display text-xl text-gunmetal">
                    {project.title}
                  </h2>
                  <p className="truncate text-xs text-gunmetal-muted">
                    /{project.slug} · Updated{" "}
                    {new Date(project.updated_at).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {filter !== "trash" ? (
                  <>
                    {filter === "all" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => moveRow(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move up"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle text-gunmetal hover:bg-buttercream-soft cursor-pointer disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveRow(idx, 1)}
                          disabled={idx === projects.length - 1}
                          aria-label="Move down"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle text-gunmetal hover:bg-buttercream-soft cursor-pointer disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setPreviewProject(rowToForm(project))}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border-subtle px-3 py-1.5 text-xs font-medium text-gunmetal hover:bg-buttercream-soft cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleToggleStatus(
                          project,
                          project.status === "published"
                            ? "unpublished"
                            : "published"
                        )
                      }
                      className="inline-flex min-h-9 items-center rounded-xl border border-border-subtle px-3 py-1.5 text-xs font-medium text-gunmetal hover:bg-buttercream-soft cursor-pointer"
                    >
                      {project.status === "published" ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditing(rowToForm(project))}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-buttercream px-3 py-1.5 text-xs font-medium text-plum-wine hover:bg-plum-wine hover:text-white cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({ row: project, permanent: false })
                      }
                      aria-label={`Delete ${project.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleRestore(project)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-buttercream px-3 py-1.5 text-xs font-medium text-plum-wine hover:bg-plum-wine hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Restore
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({ row: project, permanent: true })
                      }
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete Permanently
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create / Edit Modal */}
      {editing ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 flex items-center justify-center bg-gunmetal/45 p-3 backdrop-blur-xs sm:p-6"
        >
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4 sm:px-7">
              <h2 className="font-display text-2xl text-gunmetal">
                {editing.id ? "Edit Project" : "Create Project"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close editor"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle text-gunmetal cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div className="sm:col-span-3">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-plum-wine"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Number
                  </label>
                  <input
                    type="text"
                    value={editing.number}
                    onChange={(e) =>
                      setEditing({ ...editing, number: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-sm outline-none focus:border-plum-wine"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Category
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as ProjectCategoryType,
                      })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm outline-none focus:border-plum-wine"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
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
                    className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm outline-none focus:border-plum-wine"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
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
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-plum-wine"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    URL Slug (auto-generated if blank)
                  </label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    placeholder="ai-powered-seo-analyzer"
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-xs outline-none focus:border-plum-wine"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-sm text-gunmetal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.is_featured}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          is_featured: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-plum-wine"
                    />
                    Featured on Homepage Stack
                  </label>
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
                  placeholder="Concise summary shown on project cards"
                  className="w-full rounded-xl border border-border-subtle p-3 text-sm outline-none focus:border-plum-wine"
                />
              </div>

              <RichTextEditor
                id="project-full-description"
                label="Full Description"
                value={editing.full_description}
                onChange={(html) =>
                  setEditing({ ...editing, full_description: html })
                }
                placeholder="Write detailed architecture notes, problem solved, and outcomes..."
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <StringListEditor
                  label="Key Capabilities"
                  items={editing.capabilities}
                  onChange={(next) =>
                    setEditing({ ...editing, capabilities: next })
                  }
                  placeholder="e.g. Automated site crawl diagnostics"
                />
                <StringListEditor
                  label="Technology Stack"
                  items={editing.tech_stack}
                  onChange={(next) =>
                    setEditing({ ...editing, tech_stack: next })
                  }
                  placeholder="e.g. Next.js, Supabase, Python"
                />
              </div>

              <ImagePickerField
                label="Thumbnail Image (Supabase Storage: project-images)"
                value={editing.thumbnail_url}
                bucket="project-images"
                onChange={(url, alt) =>
                  setEditing({
                    ...editing,
                    thumbnail_url: url,
                    image_alt: editing.image_alt || alt || editing.title,
                  })
                }
                onError={(msg) => pushToast("error", msg)}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Architecture Specification URL
                  </label>
                  <input
                    type="text"
                    value={editing.architecture_spec_url}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        architecture_spec_url: e.target.value,
                      })
                    }
                    placeholder="/contact or https://..."
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-plum-wine"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    External Project URL
                  </label>
                  <input
                    type="text"
                    value={editing.external_url}
                    onChange={(e) =>
                      setEditing({ ...editing, external_url: e.target.value })
                    }
                    placeholder="https://..."
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm outline-none focus:border-plum-wine"
                  />
                </div>
              </div>

              {/* Gallery Images Manager */}
              <div className="space-y-3 rounded-2xl border border-border-subtle bg-buttercream-soft/30 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-gunmetal">
                    Gallery Images ({editing.gallery_images.length})
                  </span>
                </div>
                <ImagePickerField
                  label="Add Gallery Image"
                  value={null}
                  bucket="project-images"
                  onChange={(url, alt) => {
                    if (!url) return;
                    setEditing({
                      ...editing,
                      gallery_images: [
                        ...editing.gallery_images,
                        { url, alt: alt || editing.title },
                      ],
                    });
                  }}
                  onError={(msg) => pushToast("error", msg)}
                />
                {editing.gallery_images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {editing.gallery_images.map((item, idx) => (
                      <div
                        key={`${item.url}-${idx}`}
                        className="relative overflow-hidden rounded-xl border border-border-subtle bg-white p-1.5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.url}
                          alt={item.alt || "Gallery image"}
                          className="aspect-video w-full rounded-lg object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              gallery_images: editing.gallery_images.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          aria-label="Remove gallery image"
                          className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-red-600 shadow-xs cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-buttercream-soft/35 px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => setPreviewProject(editing)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border-subtle bg-white px-3.5 py-2 text-xs font-medium text-gunmetal hover:bg-buttercream-soft cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                Preview Before Publishing
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave("draft")}
                  className="min-h-10 rounded-xl border border-border-subtle bg-white px-4 py-2 text-xs font-medium text-gunmetal hover:bg-buttercream-soft cursor-pointer disabled:opacity-50"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave("published")}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-plum-wine px-4 py-2 text-xs font-medium text-white hover:bg-plum-wine-deep cursor-pointer disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? "Saving..." : "Save & Publish"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Live Preview Modal */}
      {previewProject ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-gunmetal/55 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border-subtle bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
                Public Card Preview
              </span>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                className="rounded-lg border border-border-subtle px-3 py-1 text-xs cursor-pointer"
              >
                Close Preview
              </button>
            </div>

            <article className="overflow-hidden rounded-[24px] border border-border-subtle bg-white">
              <div className="aspect-16/10 w-full bg-buttercream-soft p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    previewProject.thumbnail_url ||
                    previewProject.visual_fallback
                  }
                  alt={previewProject.image_alt || previewProject.title}
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-misty-soft px-3 py-1 font-mono text-xs text-gunmetal">
                    {previewProject.category}
                  </span>
                  <span className="font-mono text-xs text-plum-wine">
                    PROJECT {previewProject.number}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-gunmetal">
                  {previewProject.title || "Untitled Project"}
                </h3>
                <p className="text-sm leading-relaxed text-gunmetal-muted">
                  {previewProject.short_description ||
                    "Project description, key capabilities, technology stack, and architecture specifications pending supplied content."}
                </p>
                {previewProject.capabilities.length > 0 ? (
                  <ul className="space-y-1 text-sm text-gunmetal">
                    {previewProject.capabilities.map((cap) => (
                      <li key={cap}>• {cap}</li>
                    ))}
                  </ul>
                ) : null}
                {previewProject.tech_stack.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {previewProject.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-misty-soft px-2.5 py-1 font-mono text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          </div>
        </div>
      ) : null}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title={
          deleteTarget?.permanent
            ? "Permanently delete project?"
            : "Move project to Trash?"
        }
        description={
          deleteTarget?.permanent
            ? `Permanently delete "${deleteTarget.row.title}" from Supabase? This action cannot be undone.`
            : `"${deleteTarget?.row.title}" will be unpublished and moved to Trash. You can restore it anytime.`
        }
        confirmLabel={
          deleteTarget?.permanent ? "Delete Forever" : "Move to Trash"
        }
        busy={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
