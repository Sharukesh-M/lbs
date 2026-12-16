/**
 * Centralized environment readers for Supabase configuration.
 * Secret keys (`SUPABASE_SERVICE_ROLE_KEY`) must only be accessed on the server.
 */

export function getSupabasePublicEnv(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY?.trim();

  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabasePublicEnv() !== null;
}

export function getSupabaseServiceEnv(): {
  url: string;
  serviceRoleKey: string;
} | null {
  if (typeof window !== "undefined") {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY cannot be accessed in browser code.");
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return null;
  return { url, serviceRoleKey };
}

export function getConfiguredAdminEmail(): string | null {
  if (typeof window !== "undefined") return null;
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() || null;
}
