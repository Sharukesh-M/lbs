"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Services", href: "/admin/services", icon: Layers },
  { label: "Pages & Copy", href: "/admin/pages", icon: FileText },
  { label: "Leadership & Team", href: "/admin/team", icon: Users },
  { label: "Careers", href: "/admin/careers", icon: Briefcase },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Company & Footer", href: "/admin/settings", icon: Settings },
] as const;

export function AdminShell({
  adminEmail,
  adminName,
  children,
}: {
  adminEmail: string;
  adminName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="border-b border-border-subtle px-5 py-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-plum-wine">
            Logic Break Solutions
          </p>
          <p className="mt-1 font-display text-2xl text-gunmetal">Admin CMS</p>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1 p-3">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-plum-wine text-white"
                    : "text-gunmetal hover:bg-buttercream-soft"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-border-subtle p-4">
        <div className="rounded-xl bg-buttercream-soft px-3 py-2.5">
          <p className="truncate text-xs font-semibold text-gunmetal">
            {adminName}
          </p>
          <p className="truncate font-mono text-[11px] text-gunmetal-muted">
            {adminEmail}
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs font-medium text-gunmetal hover:bg-buttercream-soft"
        >
          View Public Website
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer disabled:opacity-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          {loggingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-buttercream-soft/45 text-gunmetal lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border-subtle bg-white lg:sticky lg:top-0 lg:block lg:h-screen">
        {navContent}
      </aside>

      {/* Mobile Top Header & Slide-Over Drawer */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border-subtle bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-plum-wine">
            Logic Break CMS
          </p>
          <p className="font-display text-lg leading-tight text-gunmetal">
            Admin Console
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-border-subtle bg-white text-gunmetal cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-gunmetal/40"
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close admin menu"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-gunmetal cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            {navContent}
          </div>
        </div>
      ) : null}

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
