"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

let cachedBrowserClient: ReturnType<typeof createBrowserClient> | null = null;

/**
 * Browser-side Supabase client (anon/publishable key only).
 * Used strictly for administrator sign-in/sign-out session management.
 */
export function createBrowserSupabaseClient() {
  const env = getSupabasePublicEnv();
  if (!env) return null;

  if (!cachedBrowserClient) {
    cachedBrowserClient = createBrowserClient(env.url, env.anonKey);
  }
  return cachedBrowserClient;
}
