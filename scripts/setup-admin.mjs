#!/usr/bin/env node
/**
 * Secure Single-Administrator Setup Script
 *
 * Reads configuration strictly from environment variables (or .env.local):
 * - NEXT_PUBLIC_SUPABASE_URL
 * - SUPABASE_SERVICE_ROLE_KEY
 * - ADMIN_EMAIL
 * - ADMIN_PASSWORD (only during CLI bootstrap; never hardcoded or stored in source)
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const rawValue = trimmed.slice(eqIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
const adminName = process.env.ADMIN_FULL_NAME || "Logic Break Administrator";

if (!supabaseUrl || !serviceRoleKey || !adminEmail || !adminPassword) {
  console.error(
    "Missing required environment variables. Please provide:\n" +
      "  NEXT_PUBLIC_SUPABASE_URL\n" +
      "  SUPABASE_SERVICE_ROLE_KEY\n" +
      "  ADMIN_EMAIL\n" +
      "  ADMIN_PASSWORD\n"
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  const { data: existingAdmin, error: lookupError } = await supabase
    .from("admin_profiles")
    .select("id, email")
    .maybeSingle();

  if (lookupError) {
    console.error("Failed querying admin_profiles (have migrations been applied?):", lookupError.message);
    process.exit(1);
  }

  if (existingAdmin && existingAdmin.email.toLowerCase() !== adminEmail.toLowerCase()) {
    console.error(
      `Refusing bootstrap: a single administrator (${existingAdmin.email}) already exists in admin_profiles.`
    );
    process.exit(1);
  }

  const { data: usersList, error: listUsersError } = await supabase.auth.admin.listUsers();
  if (listUsersError) {
    console.error("Failed listing Supabase Auth users:", listUsersError.message);
    process.exit(1);
  }

  const existingUser = usersList.users.find(
    (u) => u.email?.toLowerCase() === adminEmail.toLowerCase()
  );

  let userId = existingUser?.id;
  if (!userId) {
    const { data: created, error: createError } = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: { role: "admin", full_name: adminName },
    });
    if (createError || !created.user) {
      console.error("Failed creating administrator user:", createError?.message);
      process.exit(1);
    }
    userId = created.user.id;
    console.log(`Created administrator Auth user (${adminEmail}).`);
  } else {
    const { error: updateError } = await supabase.auth.admin.updateUserById(userId, {
      password: adminPassword,
      email_confirm: true,
      user_metadata: { role: "admin", full_name: adminName },
    });
    if (updateError) {
      console.error("Failed updating administrator password:", updateError.message);
      process.exit(1);
    }
    console.log(`Updated existing administrator Auth user (${adminEmail}).`);
  }

  const { error: upsertError } = await supabase
    .from("admin_profiles")
    .upsert(
      {
        id: userId,
        email: adminEmail,
        full_name: adminName,
        role: "admin",
        is_active: true,
        singleton_guard: true,
      },
      { onConflict: "singleton_guard" }
    );

  if (upsertError) {
    console.error("Failed setting up admin_profiles:", upsertError.message);
    process.exit(1);
  }

  console.log("Single administrator configured successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
