import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getConfiguredAdminEmail,
  isSupabaseConfigured,
} from "@/lib/supabase/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { jsonError, parseJsonBody } from "@/lib/cms/api-helpers";

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(6, "Password is required"),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return jsonError(
      "Supabase environment variables are not configured in .env.local.",
      503
    );
  }

  const rawBody = await parseJsonBody(request);
  const parsed = loginSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Please enter a valid email and password.", 400);
  }

  const expectedEmail = getConfiguredAdminEmail();
  if (expectedEmail && parsed.data.email.toLowerCase() !== expectedEmail) {
    return jsonError("Unauthorized administrator credentials.", 403);
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return jsonError("Unable to initialize Supabase auth client.", 500);
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return jsonError(error?.message || "Invalid email or password.", 401);
  }

  // Strictly verify single authorized administrator record in `admin_profiles`
  const { data: adminProfile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", data.user.id)
    .eq("role", "admin")
    .eq("is_active", true)
    .maybeSingle();

  if (profileError || !adminProfile) {
    await supabase.auth.signOut();
    return jsonError(
      "Account is not authorized as the single website administrator.",
      403
    );
  }

  return NextResponse.json({
    ok: true,
    admin: {
      email: adminProfile.email,
      full_name: adminProfile.full_name,
    },
  });
}
