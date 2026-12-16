import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabasePublicEnv, getSupabaseServiceEnv } from "@/lib/supabase/env";

/**
 * Stateless public Supabase client safe inside Next.js 16 `'use cache'` functions.
 * Reads only public published rows permitted by PostgreSQL RLS policies.
 */
export function createPublicSupabaseClient() {
  const env = getSupabasePublicEnv();
  if (!env) return null;

  return createClient(env.url, env.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Cookie-aware Supabase SSR client for Server Components, Server Actions, and Route Handlers.
 * Never call inside `'use cache'` scopes.
 */
export async function createServerSupabaseClient() {
  const env = getSupabasePublicEnv();
  if (!env) return null;

  const cookieStore = await cookies();

  return createServerClient(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Setting cookies inside read-only Server Component renders is ignored safely;
          // proxy.ts handles transparent token refresh on matching requests.
        }
      },
    },
  });
}

/**
 * Server-only privileged client (NEVER import or expose on the client).
 * Only used for server-side admin verification or storage/auth housekeeping when configured.
 */
export function createServiceRoleSupabaseClient() {
  if (typeof window !== "undefined") {
    throw new Error("createServiceRoleSupabaseClient is server-only.");
  }
  const env = getSupabaseServiceEnv();
  if (!env) return null;

  return createClient(env.url, env.serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
