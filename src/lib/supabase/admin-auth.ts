import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import {
  getConfiguredAdminEmail,
  isSupabaseConfigured,
} from "@/lib/supabase/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface AdminProfileRow {
  id: string;
  email: string;
  full_name: string;
  role: "admin";
  is_active: boolean;
}

export interface VerifiedAdminContext {
  user: User;
  profile: AdminProfileRow;
  supabase: NonNullable<Awaited<ReturnType<typeof createServerSupabaseClient>>>;
}

/**
 * Authorizes the current HTTP request server-side against Supabase Auth + `admin_profiles`.
 * Never trusts client cookies alone.
 */
export async function getVerifiedAdminContext(): Promise<VerifiedAdminContext | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user || !user.email) {
    return null;
  }

  const expectedEmail = getConfiguredAdminEmail();
  if (expectedEmail && user.email.toLowerCase() !== expectedEmail) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .eq("role", "admin")
    .eq("is_active", true)
    .maybeSingle<AdminProfileRow>();

  if (profileError || !profile) {
    return null;
  }

  return { user, profile, supabase };
}

/**
 * Guard for all protected `/admin/*` Server Component pages.
 */
export async function requireAdminOrRedirect(): Promise<VerifiedAdminContext> {
  const ctx = await getVerifiedAdminContext();
  if (!ctx) {
    redirect("/admin/login");
  }
  return ctx;
}

/**
 * Guard for all protected `/api/admin/*` Route Handlers.
 * Returns either verified admin context or an explicit 401/403 JSON response.
 */
export async function requireAdminApi(): Promise<
  | { ok: true; ctx: VerifiedAdminContext }
  | { ok: false; response: NextResponse }
> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Supabase environment variables are not configured." },
        { status: 503 }
      ),
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unable to initialize server auth client." },
        { status: 500 }
      ),
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
    };
  }

  const expectedEmail = getConfiguredAdminEmail();
  if (expectedEmail && user.email.toLowerCase() !== expectedEmail) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: administrator authorization required." },
        { status: 403 }
      ),
    };
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .eq("role", "admin")
    .eq("is_active", true)
    .maybeSingle<AdminProfileRow>();

  if (!profile) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: single-administrator verification failed." },
        { status: 403 }
      ),
    };
  }

  return { ok: true, ctx: { user, profile, supabase } };
}
