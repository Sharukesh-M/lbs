"use client";

import * as React from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  AdminToastStack,
  StatusPill,
  useAdminToasts,
} from "@/components/admin/AdminUi";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { DbPageContentRow, PublicationStatus } from "@/lib/cms/types";

type StatItem = { value: string; label: string };
type PillarItem = { number: string; title: string; description: string };

interface PageSectionForm {
  page_key: string;
  section_key: string;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  meta_json: Record<string, unknown>;
  status: PublicationStatus;
  display_order: number;
}

const SECTION_LABELS: Record<string, string> = {
  "home:hero": "Hero Section, CTAs & Statistics",
  "home:projects_heading": "Projects Section Heading",
  "home:services_heading": "What We Do Section Heading",
  "home:about_heading": "About Section Heading",
  "home:cta": "Homepage Direct Contact CTA",
  "about:hero": "About Page Hero & Introduction",
  "about:story": "Company Story & Facts",
  "about:pillars": "Mission, Vision & Approach",
};

function normalizeSections(rows: DbPageContentRow[]): PageSectionForm[] {
  return rows.map((r) => ({
    page_key: r.page_key,
    section_key: r.section_key,
    label:
      SECTION_LABELS[`${r.page_key}:${r.section_key}`] ||
      `${r.page_key} / ${r.section_key}`,
    eyebrow: r.eyebrow || "",
    title: r.title || "",
    subtitle: r.subtitle || "",
    body: r.body || "",
    meta_json: r.meta_json || {},
    status: r.status,
    display_order: r.display_order,
  }));
}

export function PagesManager({
  initialSections,
}: {
  initialSections: DbPageContentRow[];
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [sections, setSections] = React.useState<PageSectionForm[]>(() =>
    normalizeSections(initialSections)
  );
  const [activePage, setActivePage] = React.useState<"home" | "about">("home");
  const [savingKey, setSavingKey] = React.useState<string | null>(null);

  const visibleSections = sections.filter((s) => s.page_key === activePage);

  const updateSection = (
    pageKey: string,
    sectionKey: string,
    updater: (prev: PageSectionForm) => PageSectionForm
  ) => {
    setSections((prev) =>
      prev.map((s) =>
        s.page_key === pageKey && s.section_key === sectionKey ? updater(s) : s
      )
    );
  };

  const handleSaveSection = async (sec: PageSectionForm) => {
    const key = `${sec.page_key}:${sec.section_key}`;
    setSavingKey(key);
    try {
      const res = await fetch("/api/admin/pages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: sec.page_key,
          section_key: sec.section_key,
          eyebrow: sec.eyebrow || null,
          title: sec.title || null,
          subtitle: sec.subtitle || null,
          body: sec.body || null,
          meta_json: sec.meta_json,
          status: sec.status,
          display_order: sec.display_order,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed saving page section.");
        return;
      }
      pushToast("success", `Updated ${sec.label} and revalidated public pages.`);
    } catch {
      pushToast("error", "Network error saving section.");
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
          Website Content CMS
        </p>
        <h1 className="mt-1 font-display text-3xl text-gunmetal">
          Home &amp; About Page Sections
        </h1>
      </header>

      <div className="flex gap-2">
        {(
          [
            { key: "home", label: "Home Page" },
            { key: "about", label: "About Page" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActivePage(tab.key)}
            className={`min-h-10 rounded-xl border px-4 py-2 text-sm font-medium cursor-pointer ${
              activePage === tab.key
                ? "border-plum-wine bg-plum-wine text-white"
                : "border-border-subtle bg-white text-gunmetal hover:bg-buttercream-soft"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visibleSections.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-white p-6 text-sm text-gunmetal-muted">
          No seeded sections found for this page yet. Run <code className="font-mono">supabase/seed.sql</code> to populate initial content.
        </div>
      ) : (
        <div className="space-y-6">
          {visibleSections.map((sec) => {
            const key = `${sec.page_key}:${sec.section_key}`;
            const isHero = key === "home:hero";
            const isAboutStory = key === "about:story";
            const isAboutPillars = key === "about:pillars";
            const stats = (Array.isArray(sec.meta_json.stats)
              ? sec.meta_json.stats
              : []) as StatItem[];
            const pillars = (Array.isArray(sec.meta_json.items)
              ? sec.meta_json.items
              : []) as PillarItem[];

            return (
              <section
                key={key}
                className="space-y-4 rounded-3xl border border-border-subtle bg-white p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum-wine">
                      {sec.page_key} / {sec.section_key}
                    </p>
                    <h2 className="font-display text-2xl text-gunmetal">
                      {sec.label}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusPill status={sec.status} />
                    <select
                      value={sec.status}
                      onChange={(e) =>
                        updateSection(sec.page_key, sec.section_key, (p) => ({
                          ...p,
                          status: e.target.value as PublicationStatus,
                        }))
                      }
                      className="min-h-9 rounded-xl border border-border-subtle bg-white px-2.5 text-xs"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="unpublished">Unpublished</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                      Eyebrow / Label
                    </label>
                    <input
                      type="text"
                      value={sec.eyebrow}
                      onChange={(e) =>
                        updateSection(sec.page_key, sec.section_key, (p) => ({
                          ...p,
                          eyebrow: e.target.value,
                        }))
                      }
                      className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
                      Heading / Title
                    </label>
                    <input
                      type="text"
                      value={sec.title}
                      onChange={(e) =>
                        updateSection(sec.page_key, sec.section_key, (p) => ({
                          ...p,
                          title: e.target.value,
                        }))
                      }
                      className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
                    />
                  </div>
                </div>

                {!isAboutPillars ? (
                  <RichTextEditor
                    id={`body-${key}`}
                    label="Description / Body"
                    value={sec.body}
                    minHeightClass="min-h-24"
                    onChange={(html) =>
                      updateSection(sec.page_key, sec.section_key, (p) => ({
                        ...p,
                        body: html,
                      }))
                    }
                  />
                ) : null}

                {isHero ? (
                  <div className="space-y-4 rounded-2xl border border-border-subtle bg-buttercream-soft/35 p-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
                          Primary CTA Label
                        </label>
                        <input
                          type="text"
                          value={String(sec.meta_json.primaryCtaLabel || "")}
                          onChange={(e) =>
                            updateSection(sec.page_key, sec.section_key, (p) => ({
                              ...p,
                              meta_json: {
                                ...p.meta_json,
                                primaryCtaLabel: e.target.value,
                              },
                            }))
                          }
                          className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
                          Primary CTA Link
                        </label>
                        <input
                          type="text"
                          value={String(sec.meta_json.primaryCtaHref || "")}
                          onChange={(e) =>
                            updateSection(sec.page_key, sec.section_key, (p) => ({
                              ...p,
                              meta_json: {
                                ...p.meta_json,
                                primaryCtaHref: e.target.value,
                              },
                            }))
                          }
                          className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
                          Secondary CTA Label
                        </label>
                        <input
                          type="text"
                          value={String(sec.meta_json.secondaryCtaLabel || "")}
                          onChange={(e) =>
                            updateSection(sec.page_key, sec.section_key, (p) => ({
                              ...p,
                              meta_json: {
                                ...p.meta_json,
                                secondaryCtaLabel: e.target.value,
                              },
                            }))
                          }
                          className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
                          Secondary CTA Link
                        </label>
                        <input
                          type="text"
                          value={String(sec.meta_json.secondaryCtaHref || "")}
                          onChange={(e) =>
                            updateSection(sec.page_key, sec.section_key, (p) => ({
                              ...p,
                              meta_json: {
                                ...p.meta_json,
                                secondaryCtaHref: e.target.value,
                              },
                            }))
                          }
                          className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 font-mono text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-border-subtle pt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.08em]">
                          Homepage Statistics
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSection(sec.page_key, sec.section_key, (p) => ({
                              ...p,
                              meta_json: {
                                ...p.meta_json,
                                stats: [...stats, { value: "", label: "" }],
                              },
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-plum-wine border border-border-subtle cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add Stat
                        </button>
                      </div>
                      {stats.map((st, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-12 items-center gap-2"
                        >
                          <input
                            type="text"
                            placeholder="50+"
                            value={st.value}
                            onChange={(e) => {
                              const next = [...stats];
                              next[idx] = { ...next[idx], value: e.target.value };
                              updateSection(sec.page_key, sec.section_key, (p) => ({
                                ...p,
                                meta_json: { ...p.meta_json, stats: next },
                              }));
                            }}
                            className="col-span-4 min-h-9 rounded-xl border border-border-subtle bg-white px-3 text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Completed Projects"
                            value={st.label}
                            onChange={(e) => {
                              const next = [...stats];
                              next[idx] = { ...next[idx], label: e.target.value };
                              updateSection(sec.page_key, sec.section_key, (p) => ({
                                ...p,
                                meta_json: { ...p.meta_json, stats: next },
                              }));
                            }}
                            className="col-span-7 min-h-9 rounded-xl border border-border-subtle bg-white px-3 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = stats.filter((_, i) => i !== idx);
                              updateSection(sec.page_key, sec.section_key, (p) => ({
                                ...p,
                                meta_json: { ...p.meta_json, stats: next },
                              }));
                            }}
                            aria-label="Remove stat"
                            className="col-span-1 inline-flex h-9 items-center justify-center rounded-xl text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {isAboutStory ? (
                  <div className="space-y-4 rounded-2xl border border-border-subtle bg-buttercream-soft/35 p-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
                        Secondary Story Paragraph
                      </label>
                      <textarea
                        rows={2}
                        value={String(sec.meta_json.secondaryParagraph || "")}
                        onChange={(e) =>
                          updateSection(sec.page_key, sec.section_key, (p) => ({
                            ...p,
                            meta_json: {
                              ...p.meta_json,
                              secondaryParagraph: e.target.value,
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-border-subtle bg-white p-3 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        ["foundedShort", "Founded Badge"],
                        ["globalDeliveries", "Deliveries Badge"],
                        ["deepTechTag", "Core Tag Badge"],
                        ["completedProjectsValue", "Completed Count"],
                        ["completedProjectsSummary", "Completed Summary"],
                        ["foundedDate", "Founded Date"],
                        ["operatingLocation", "Operating Location"],
                      ].map(([field, fieldLabel]) => (
                        <div key={field}>
                          <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em]">
                            {fieldLabel}
                          </label>
                          <input
                            type="text"
                            value={String(sec.meta_json[field] || "")}
                            onChange={(e) =>
                              updateSection(
                                sec.page_key,
                                sec.section_key,
                                (p) => ({
                                  ...p,
                                  meta_json: {
                                    ...p.meta_json,
                                    [field]: e.target.value,
                                  },
                                })
                              )
                            }
                            className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {isAboutPillars ? (
                  <div className="space-y-3">
                    {pillars.map((pillar, idx) => (
                      <div
                        key={pillar.number + idx}
                        className="grid grid-cols-1 gap-3 rounded-2xl border border-border-subtle bg-buttercream-soft/35 p-4 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-[11px] font-semibold uppercase">
                            Number
                          </label>
                          <input
                            type="text"
                            value={pillar.number}
                            onChange={(e) => {
                              const next = [...pillars];
                              next[idx] = { ...next[idx], number: e.target.value };
                              updateSection(sec.page_key, sec.section_key, (p) => ({
                                ...p,
                                meta_json: { ...p.meta_json, items: next },
                              }));
                            }}
                            className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 font-mono text-xs"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="mb-1 block text-[11px] font-semibold uppercase">
                            Pillar Title
                          </label>
                          <input
                            type="text"
                            value={pillar.title}
                            onChange={(e) => {
                              const next = [...pillars];
                              next[idx] = { ...next[idx], title: e.target.value };
                              updateSection(sec.page_key, sec.section_key, (p) => ({
                                ...p,
                                meta_json: { ...p.meta_json, items: next },
                              }));
                            }}
                            className="min-h-9 w-full rounded-xl border border-border-subtle bg-white px-3 text-sm"
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label className="mb-1 block text-[11px] font-semibold uppercase">
                            Description
                          </label>
                          <textarea
                            rows={2}
                            value={pillar.description}
                            onChange={(e) => {
                              const next = [...pillars];
                              next[idx] = {
                                ...next[idx],
                                description: e.target.value,
                              };
                              updateSection(sec.page_key, sec.section_key, (p) => ({
                                ...p,
                                meta_json: { ...p.meta_json, items: next },
                              }));
                            }}
                            className="w-full rounded-xl border border-border-subtle bg-white p-2.5 text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    disabled={savingKey === key}
                    onClick={() => handleSaveSection(sec)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-plum-wine px-4 py-2 text-xs font-medium text-white hover:bg-plum-wine-deep cursor-pointer disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {savingKey === key ? "Saving..." : "Save Section"}
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      )}

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
