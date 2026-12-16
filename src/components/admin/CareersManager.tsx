"use client";

import * as React from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  AdminToastStack,
  ConfirmDeleteModal,
  StatusPill,
  useAdminToasts,
} from "@/components/admin/AdminUi";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { DbCareerRow, PublicationStatus } from "@/lib/cms/types";

interface CareerFormState {
  id?: string;
  slug: string;
  title: string;
  employment_type: string;
  description: string;
  status: PublicationStatus;
  display_order: number;
}

function emptyCareerForm(order: number): CareerFormState {
  return {
    slug: "",
    title: "",
    employment_type: "",
    description: "",
    status: "published",
    display_order: order,
  };
}

function toCareerForm(row: DbCareerRow): CareerFormState {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    employment_type: row.employment_type || "",
    description: row.description || "",
    status: row.status,
    display_order: row.display_order,
  };
}

export function CareersManager({
  initialCareers,
}: {
  initialCareers: DbCareerRow[];
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [careers, setCareers] = React.useState<DbCareerRow[]>(initialCareers);
  const [editing, setEditing] = React.useState<CareerFormState | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<DbCareerRow | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      pushToast("error", "Role title is required.");
      return;
    }
    setSaving(true);
    try {
      const isUpdate = Boolean(editing.id);
      const endpoint = isUpdate
        ? `/api/admin/careers/${editing.id}`
        : "/api/admin/careers";
      const res = await fetch(endpoint, {
        method: isUpdate ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editing,
          employment_type: editing.employment_type || null,
          description: editing.description || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed saving role.");
        return;
      }
      const saved = data.career as DbCareerRow;
      setCareers((prev) => {
        const exists = prev.some((c) => c.id === saved.id);
        const next = exists
          ? prev.map((c) => (c.id === saved.id ? saved : c))
          : [...prev, saved];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });
      setEditing(null);
      pushToast("success", `Saved "${saved.title}".`);
    } catch {
      pushToast("error", "Network error saving role.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/careers/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        pushToast("error", data.error || "Delete failed.");
        return;
      }
      setCareers((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      pushToast("success", `Removed "${deleteTarget.title}".`);
      setDeleteTarget(null);
    } catch {
      pushToast("error", "Network error deleting role.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
            Opportunities CMS
          </p>
          <h1 className="mt-1 font-display text-3xl text-gunmetal">
            Career Opportunities
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setEditing(emptyCareerForm(careers.length + 1))}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-plum-wine px-4 py-2 text-sm font-medium text-white hover:bg-plum-wine-deep cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Role
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {careers.map((role) => (
          <article
            key={role.id}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <StatusPill status={role.status} />
                <span className="font-mono text-[11px] text-gunmetal-muted">
                  Order: {role.display_order}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl text-gunmetal">
                {role.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-plum-wine">
                {role.employment_type || "Employment Type Pending"}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setEditing(toCareerForm(role))}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-buttercream px-3 py-1.5 text-xs font-medium text-plum-wine hover:bg-plum-wine hover:text-white cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(role)}
                aria-label={`Delete ${role.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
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
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-border-subtle bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4 sm:px-7">
              <h2 className="font-display text-2xl text-gunmetal">
                {editing.id ? "Edit Career Role" : "Create Career Role"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-7">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                  Role Title
                </label>
                <input
                  type="text"
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                  className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Employment Type
                  </label>
                  <input
                    type="text"
                    value={editing.employment_type}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        employment_type: e.target.value,
                      })
                    }
                    placeholder="Full-Time / Remote"
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                  />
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

              <RichTextEditor
                id="career-description"
                label="Role Description"
                value={editing.description}
                onChange={(html) =>
                  setEditing({ ...editing, description: html })
                }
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
                {saving ? "Saving..." : "Save Role"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Remove career role?"
        description={`"${deleteTarget?.title}" will be removed from the public Careers page.`}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
