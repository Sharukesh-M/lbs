import * as React from "react";
import type { Metadata } from "next";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};

async function ProtectedAdminContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await requireAdminOrRedirect();

  return (
    <AdminShell
      adminEmail={ctx.profile.email}
      adminName={ctx.profile.full_name}
    >
      {children}
    </AdminShell>
  );
}

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-buttercream-soft/45 p-6 font-mono text-xs uppercase tracking-[0.14em] text-plum-wine">
          Verifying administrator session...
        </div>
      }
    >
      <ProtectedAdminContainer>{children}</ProtectedAdminContainer>
    </React.Suspense>
  );
}
