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
import type { DbTeamMemberRow, PublicationStatus } from "@/lib/cms/types";

interface TeamFormState {
  id?: string;
  name: string;
  designation: string;
  member_type: "founder" | "co_partner" | "member";
  statement: string;
  profile_image_url: string | null;
  profile_image_alt: string;
  status: PublicationStatus;
  display_order: number;
}

function emptyTeamForm(order: number): TeamFormState {
  return {
    name: "",
    designation: "Co-Partner",
    member_type: "co_partner",
    statement: "",
    profile_image_url: null,
    profile_image_alt: "",
    status: "published",
    display_order: order,
  };
}

function toTeamForm(row: DbTeamMemberRow): TeamFormState {
  return {
    id: row.id,
    name: row.name,
    designation: row.designation,
    member_type: row.member_type,
    statement: row.statement || "",
    profile_image_url: row.profile_image_url,
    profile_image_alt: row.profile_image_alt || "",
    status: row.status,
    display_order: row.display_order,
  };
}

export function TeamManager({
  initialMembers,
}: {
  initialMembers: DbTeamMemberRow[];
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [members, setMembers] = React.useState<DbTeamMemberRow[]>(initialMembers);
  const [editing, setEditing] = React.useState<TeamFormState | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] =
    React.useState<DbTeamMemberRow | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.name.trim() || !editing.designation.trim()) {
      pushToast("error", "Name and designation are required.");
      return;
    }
    setSaving(true);
    try {
      const isUpdate = Boolean(editing.id);
      const endpoint = isUpdate
        ? `/api/admin/team/${editing.id}`
        : "/api/admin/team";
      const res = await fetch(endpoint, {
        method: isUpdate ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editing,
          statement: editing.statement || null,
          profile_image_alt: editing.profile_image_alt || editing.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed saving team member.");
        return;
      }
      const saved = data.member as DbTeamMemberRow;
      setMembers((prev) => {
        const exists = prev.some((m) => m.id === saved.id);
        const next = exists
          ? prev.map((m) => (m.id === saved.id ? saved : m))
          : [...prev, saved];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });
      setEditing(null);
      pushToast("success", `Saved "${saved.name}".`);
    } catch {
      pushToast("error", "Network error saving member.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/team/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        pushToast("error", data.error || "Failed deleting member.");
        return;
      }
      setMembers((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      pushToast("success", `Removed "${deleteTarget.name}".`);
      setDeleteTarget(null);
    } catch {
      pushToast("error", "Network error deleting member.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
            Executive Leadership &amp; Partners
          </p>
          <h1 className="mt-1 font-display text-3xl text-gunmetal">
            Team Management
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setEditing(emptyTeamForm(members.length + 1))}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-plum-wine px-4 py-2 text-sm font-medium text-white hover:bg-plum-wine-deep cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Member
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <article
            key={member.id}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-plum-wine">
                  {member.member_type.replace("_", " ")} · #{member.display_order}
                </span>
                <StatusPill status={member.status} />
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-buttercream-soft font-display text-xl text-plum-wine">
                  {member.profile_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.profile_image_url}
                      alt={member.profile_image_alt || member.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    member.name.slice(0, 2)
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-2xl text-gunmetal">
                    {member.name}
                  </h2>
                  <p className="truncate text-xs text-gunmetal-muted">
                    {member.designation}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setEditing(toTeamForm(member))}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-buttercream px-3 py-1.5 text-xs font-medium text-plum-wine hover:bg-plum-wine hover:text-white cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(member)}
                aria-label={`Delete ${member.name}`}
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
                {editing.id ? "Edit Member" : "Add Member"}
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={editing.designation}
                    onChange={(e) =>
                      setEditing({ ...editing, designation: e.target.value })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                    Role Group
                  </label>
                  <select
                    value={editing.member_type}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        member_type: e.target.value as
                          | "founder"
                          | "co_partner"
                          | "member",
                      })
                    }
                    className="min-h-10 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                  >
                    <option value="founder">Founder</option>
                    <option value="co_partner">Co-Partner</option>
                    <option value="member">Team Member</option>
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

              <RichTextEditor
                id="team-statement"
                label="Founder / Member Statement (optional)"
                value={editing.statement}
                minHeightClass="min-h-24"
                onChange={(html) => setEditing({ ...editing, statement: html })}
              />

              <ImagePickerField
                label="Profile Image (Supabase Storage: leadership-images)"
                value={editing.profile_image_url}
                bucket="leadership-images"
                onChange={(url, alt) =>
                  setEditing({
                    ...editing,
                    profile_image_url: url,
                    profile_image_alt:
                      editing.profile_image_alt || alt || editing.name,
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
                {saving ? "Saving..." : "Save Member"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Remove team member?"
        description={`"${deleteTarget?.name}" will be removed from the About page leadership listing.`}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
