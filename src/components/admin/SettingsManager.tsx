"use client";

import * as React from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { AdminToastStack, useAdminToasts } from "@/components/admin/AdminUi";
import { ImagePickerField } from "@/components/admin/ImagePickerField";
import type {
  DbCompanySettingsRow,
  FooterColumnJson,
  NavLinkJson,
} from "@/lib/cms/types";

interface SettingsFormState {
  company_name: string;
  short_name: string;
  tagline: string;
  company_description: string;
  copyright_text: string;
  site_url: string;
  official_email: string;
  contact_number: string;
  whatsapp_number: string;
  operating_location: string;
  track_record_summary: string;
  contact_description: string;
  brand_logo_url: string | null;
  brand_dark_logo_url: string | null;
  nav_links: NavLinkJson[];
  footer_columns: FooterColumnJson[];
}

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: DbCompanySettingsRow | null;
}) {
  const { toasts, pushToast, dismissToast } = useAdminToasts();
  const [saving, setSaving] = React.useState(false);

  const [form, setForm] = React.useState<SettingsFormState>({
    company_name: initialSettings?.company_name ?? "Logic Break Solutions",
    short_name: initialSettings?.short_name ?? "Logic Break",
    tagline:
      initialSettings?.tagline ?? "BREAKING LIMITS. BUILDING INTELLIGENCE.",
    company_description:
      initialSettings?.company_description ??
      "Transforming ambitious ideas into intelligent digital solutions. From next-generation AI systems to scalable software products, we build technology that moves businesses forward.",
    copyright_text:
      initialSettings?.copyright_text ??
      "© 2026 LOGIC BREAK SOLUTIONS. All Rights Reserved.",
    site_url: initialSettings?.site_url ?? "https://logicbreaksolutions.example",
    official_email:
      initialSettings?.official_email ?? "logicbreaksolutions@gmail.com",
    contact_number: initialSettings?.contact_number ?? "+91 6369959510",
    whatsapp_number: initialSettings?.whatsapp_number ?? "+91 6369959510",
    operating_location:
      initialSettings?.operating_location ?? "India // Global Clients",
    track_record_summary:
      initialSettings?.track_record_summary ??
      "Founded: 22 August 2026 · 50+ Completed Projects",
    contact_description:
      initialSettings?.contact_description ??
      "Reach out via official email (logicbreaksolutions@gmail.com) or WhatsApp & phone (+91 6369959510).",
    brand_logo_url: initialSettings?.brand_logo_url ?? null,
    brand_dark_logo_url: initialSettings?.brand_dark_logo_url ?? null,
    nav_links: Array.isArray(initialSettings?.nav_links)
      ? initialSettings.nav_links
      : [],
    footer_columns: Array.isArray(initialSettings?.footer_columns)
      ? initialSettings.footer_columns
      : [],
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error || "Failed saving company settings.");
        return;
      }
      pushToast(
        "success",
        "Company, contact, navigation, and footer settings updated."
      );
    } catch {
      pushToast("error", "Network error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
            Global Configuration
          </p>
          <h1 className="mt-1 font-display text-3xl text-gunmetal">
            Company, Contact, Navigation &amp; Footer
          </h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-plum-wine px-4 py-2 text-sm font-medium text-white hover:bg-plum-wine-deep cursor-pointer disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save All Settings"}
        </button>
      </header>

      {/* Company Identity & Brand Statement */}
      <section className="space-y-4 rounded-3xl border border-border-subtle bg-white p-5 sm:p-7">
        <h2 className="font-display text-2xl text-gunmetal">
          Company Identity &amp; Footer Statement
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Company Name
            </label>
            <input
              type="text"
              value={form.company_name}
              onChange={(e) => setForm({ ...form, company_name: e.target.value })}
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Brand Statement
            </label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
            Company Description
          </label>
          <textarea
            rows={2}
            value={form.company_description}
            onChange={(e) =>
              setForm({ ...form, company_description: e.target.value })
            }
            className="w-full rounded-xl border border-border-subtle p-3 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Copyright Text
            </label>
            <input
              type="text"
              value={form.copyright_text}
              onChange={(e) =>
                setForm({ ...form, copyright_text: e.target.value })
              }
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Canonical Website URL
            </label>
            <input
              type="url"
              value={form.site_url}
              onChange={(e) => setForm({ ...form, site_url: e.target.value })}
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ImagePickerField
            label="Primary Light-Background Logo (optional override)"
            value={form.brand_logo_url}
            bucket="website-media"
            onChange={(url) => setForm({ ...form, brand_logo_url: url })}
            onError={(msg) => pushToast("error", msg)}
          />
          <ImagePickerField
            label="Footer Dark-Background Logo (optional override)"
            value={form.brand_dark_logo_url}
            bucket="website-media"
            onChange={(url) => setForm({ ...form, brand_dark_logo_url: url })}
            onError={(msg) => pushToast("error", msg)}
          />
        </div>
      </section>

      {/* Contact Details */}
      <section className="space-y-4 rounded-3xl border border-border-subtle bg-white p-5 sm:p-7">
        <h2 className="font-display text-2xl text-gunmetal">
          Contact Information
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Official Email
            </label>
            <input
              type="email"
              value={form.official_email}
              onChange={(e) =>
                setForm({ ...form, official_email: e.target.value })
              }
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Contact Number
            </label>
            <input
              type="text"
              value={form.contact_number}
              onChange={(e) =>
                setForm({ ...form, contact_number: e.target.value })
              }
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              WhatsApp Number
            </label>
            <input
              type="text"
              value={form.whatsapp_number}
              onChange={(e) =>
                setForm({ ...form, whatsapp_number: e.target.value })
              }
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 font-mono text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
              Operating Location
            </label>
            <input
              type="text"
              value={form.operating_location}
              onChange={(e) =>
                setForm({ ...form, operating_location: e.target.value })
              }
              className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
            Track Record Summary
          </label>
          <input
            type="text"
            value={form.track_record_summary}
            onChange={(e) =>
              setForm({ ...form, track_record_summary: e.target.value })
            }
            className="min-h-10 w-full rounded-xl border border-border-subtle px-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em]">
            Contact Page Hero Description
          </label>
          <textarea
            rows={2}
            value={form.contact_description}
            onChange={(e) =>
              setForm({ ...form, contact_description: e.target.value })
            }
            className="w-full rounded-xl border border-border-subtle p-3 text-sm"
          />
        </div>
      </section>

      {/* Visual Navigation Links Editor */}
      <section className="space-y-4 rounded-3xl border border-border-subtle bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-gunmetal">
            Header Navigation Links
          </h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                nav_links: [...form.nav_links, { label: "New Link", href: "/" }],
              })
            }
            className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-border-subtle px-3 py-1.5 text-xs font-medium text-plum-wine cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add Nav Item
          </button>
        </div>

        <div className="space-y-3">
          {form.nav_links.map((item, idx) => (
            <div
              key={`${item.href}-${idx}`}
              className="grid grid-cols-12 items-center gap-2 rounded-2xl border border-border-subtle bg-buttercream-soft/35 p-3"
            >
              <input
                type="text"
                value={item.label}
                onChange={(e) => {
                  const next = [...form.nav_links];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setForm({ ...form, nav_links: next });
                }}
                placeholder="Label"
                className="col-span-5 min-h-9 rounded-xl border border-border-subtle bg-white px-3 text-sm"
              />
              <input
                type="text"
                value={item.href}
                onChange={(e) => {
                  const next = [...form.nav_links];
                  next[idx] = { ...next[idx], href: e.target.value };
                  setForm({ ...form, nav_links: next });
                }}
                placeholder="/path"
                className="col-span-6 min-h-9 rounded-xl border border-border-subtle bg-white px-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    nav_links: form.nav_links.filter((_, i) => i !== idx),
                  })
                }
                aria-label="Remove nav link"
                className="col-span-1 inline-flex h-9 items-center justify-center rounded-xl text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Footer Columns Editor */}
      <section className="space-y-4 rounded-3xl border border-border-subtle bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-gunmetal">
            Footer Link Columns
          </h2>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                footer_columns: [
                  ...form.footer_columns,
                  { heading: "Links", links: [{ label: "Contact", href: "/contact" }] },
                ],
              })
            }
            className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-border-subtle px-3 py-1.5 text-xs font-medium text-plum-wine cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add Column
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {form.footer_columns.map((col, colIdx) => (
            <div
              key={`${col.heading}-${colIdx}`}
              className="space-y-3 rounded-2xl border border-border-subtle bg-buttercream-soft/35 p-4"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={col.heading}
                  onChange={(e) => {
                    const next = [...form.footer_columns];
                    next[colIdx] = { ...next[colIdx], heading: e.target.value };
                    setForm({ ...form, footer_columns: next });
                  }}
                  className="min-h-9 flex-1 rounded-xl border border-border-subtle bg-white px-3 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      footer_columns: form.footer_columns.filter(
                        (_, i) => i !== colIdx
                      ),
                    })
                  }
                  aria-label="Remove footer column"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {col.links.map((link, linkIdx) => (
                  <div key={`${link.href}-${linkIdx}`} className="flex gap-1.5">
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => {
                        const next = [...form.footer_columns];
                        const links = [...next[colIdx].links];
                        links[linkIdx] = {
                          ...links[linkIdx],
                          label: e.target.value,
                        };
                        next[colIdx] = { ...next[colIdx], links };
                        setForm({ ...form, footer_columns: next });
                      }}
                      placeholder="Label"
                      className="min-h-8 w-1/2 rounded-lg border border-border-subtle bg-white px-2 text-xs"
                    />
                    <input
                      type="text"
                      value={link.href}
                      onChange={(e) => {
                        const next = [...form.footer_columns];
                        const links = [...next[colIdx].links];
                        links[linkIdx] = {
                          ...links[linkIdx],
                          href: e.target.value,
                        };
                        next[colIdx] = { ...next[colIdx], links };
                        setForm({ ...form, footer_columns: next });
                      }}
                      placeholder="/href"
                      className="min-h-8 w-1/2 rounded-lg border border-border-subtle bg-white px-2 font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...form.footer_columns];
                        next[colIdx] = {
                          ...next[colIdx],
                          links: next[colIdx].links.filter(
                            (_, i) => i !== linkIdx
                          ),
                        };
                        setForm({ ...form, footer_columns: next });
                      }}
                      aria-label="Remove footer link"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    const next = [...form.footer_columns];
                    next[colIdx] = {
                      ...next[colIdx],
                      links: [
                        ...next[colIdx].links,
                        { label: "Link", href: "/" },
                      ],
                    };
                    setForm({ ...form, footer_columns: next });
                  }}
                  className="inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-lg border border-border-subtle bg-white text-xs text-plum-wine cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Add Link
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AdminToastStack toasts={toasts} onDismiss={dismissToast} />
    </form>
  );
}
