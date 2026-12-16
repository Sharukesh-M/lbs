import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  Settings,
  Users,
} from "lucide-react";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import type { DbActivityLogRow } from "@/lib/cms/types";

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdminOrRedirect();

  const [
    totalProjectsRes,
    publishedProjectsRes,
    draftProjectsRes,
    totalServicesRes,
    totalTeamRes,
    activeCareersRes,
    recentLogsRes,
  ] = await Promise.all([
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "published")
      .is("deleted_at", null),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft")
      .is("deleted_at", null),
    supabase
      .from("services")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null),
    supabase
      .from("team_members")
      .select("id", { count: "exact", head: true })
      .is("deleted_at", null),
    supabase
      .from("career_opportunities")
      .select("id", { count: "exact", head: true })
      .eq("status", "published")
      .is("deleted_at", null),
    supabase
      .from("activity_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const stats = [
    {
      label: "Total Projects",
      value: totalProjectsRes.count ?? 0,
      tone: "text-plum-wine",
      href: "/admin/projects",
    },
    {
      label: "Published Projects",
      value: publishedProjectsRes.count ?? 0,
      tone: "text-emerald-700",
      href: "/admin/projects",
    },
    {
      label: "Draft Projects",
      value: draftProjectsRes.count ?? 0,
      tone: "text-amber-700",
      href: "/admin/projects",
    },
    {
      label: "Total Services",
      value: totalServicesRes.count ?? 0,
      tone: "text-electric-blue",
      href: "/admin/services",
    },
    {
      label: "Team Members",
      value: totalTeamRes.count ?? 0,
      tone: "text-violet",
      href: "/admin/team",
    },
    {
      label: "Active Career Roles",
      value: activeCareersRes.count ?? 0,
      tone: "text-gunmetal",
      href: "/admin/careers",
    },
  ];

  const quickActions = [
    {
      title: "Projects & Case Studies",
      description: "Create, reorder, preview, publish, or archive portfolio projects.",
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      title: "Services Management",
      description: "Edit core services and practice route breakdowns.",
      href: "/admin/services",
      icon: Layers,
    },
    {
      title: "Pages & Copy",
      description: "Update Homepage hero, stats, About story, Mission, Vision, and Approach.",
      href: "/admin/pages",
      icon: FileText,
    },
    {
      title: "Leadership & Co-Partners",
      description: "Manage founder, co-partners, designations, and portraits.",
      href: "/admin/team",
      icon: Users,
    },
    {
      title: "Career Opportunities",
      description: "Manage roles, employment types, and publish status.",
      href: "/admin/careers",
      icon: Briefcase,
    },
    {
      title: "Media Library",
      description: "Upload, preview, replace, and remove Supabase Storage images.",
      href: "/admin/media",
      icon: ImageIcon,
    },
    {
      title: "Company, Contact & Footer",
      description: "Update official email, phone, WhatsApp, navigation, and footer.",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  const recentLogs = (recentLogsRes.data ?? []) as DbActivityLogRow[];

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
            Supabase PostgreSQL Live Overview
          </p>
          <h1 className="mt-1 font-display text-3xl text-gunmetal sm:text-4xl">
            Content Management Dashboard
          </h1>
        </div>
        <Link
          href="/admin/projects"
          className="inline-flex min-h-10 items-center gap-2 self-start rounded-xl bg-plum-wine px-4 py-2 text-sm font-medium text-white hover:bg-plum-wine-deep"
        >
          Manage Projects
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </header>

      {/* Live Database Statistics */}
      <section aria-label="Database statistics">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-border-subtle bg-white p-5 transition-colors hover:border-plum-wine/40"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gunmetal-muted">
                {stat.label}
              </p>
              <p className={`mt-2 font-display text-3xl ${stat.tone}`}>
                {stat.value}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Management Shortcuts */}
        <section className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl text-gunmetal">
            Quick Management
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {quickActions.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-4 transition-colors hover:border-plum-wine/45"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-buttercream-soft text-plum-wine">
                        <Icon className="h-4 w-4" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-gunmetal-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-plum-wine" />
                    </div>
                    <h3 className="mt-3 font-display text-lg text-gunmetal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gunmetal-muted">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Activity Log */}
        <section className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-2xl text-gunmetal">
            Recent Content Updates
          </h2>
          <div className="rounded-2xl border border-border-subtle bg-white p-5">
            {recentLogs.length === 0 ? (
              <p className="text-sm text-gunmetal-muted">
                No updates recorded yet. Any create, edit, publish, or media
                action will appear here automatically.
              </p>
            ) : (
              <ul className="divide-y divide-border-subtle">
                {recentLogs.map((log) => (
                  <li key={log.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-plum-wine">
                        {log.entity_type} · {log.action}
                      </span>
                      <span className="font-mono text-[10px] text-gunmetal-muted">
                        {new Date(log.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-gunmetal">
                      {log.entity_title}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
