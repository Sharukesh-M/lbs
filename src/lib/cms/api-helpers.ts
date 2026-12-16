import { NextResponse } from "next/server";
import type { VerifiedAdminContext } from "@/lib/supabase/admin-auth";

export async function logAdminActivity(
  ctx: VerifiedAdminContext,
  entry: {
    entity_type: string;
    entity_id?: string | null;
    entity_title: string;
    action: string;
  }
) {
  await ctx.supabase.from("activity_logs").insert({
    entity_type: entry.entity_type,
    entity_id: entry.entity_id ?? null,
    entity_title: entry.entity_title,
    action: entry.action,
    actor_email: ctx.profile.email,
  });
}

export async function parseJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function jsonError(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: message, details }, { status });
}
