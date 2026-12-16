import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { SettingsManager } from "@/components/admin/SettingsManager";
import type { DbCompanySettingsRow } from "@/lib/cms/types";

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdminOrRedirect();

  const { data } = await supabase
    .from("company_settings")
    .select("*")
    .maybeSingle();

  return (
    <SettingsManager
      initialSettings={(data ?? null) as DbCompanySettingsRow | null}
    />
  );
}
