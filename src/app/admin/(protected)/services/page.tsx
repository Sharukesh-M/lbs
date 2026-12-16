import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { ServicesManager } from "@/components/admin/ServicesManager";
import type { DbServiceRow } from "@/lib/cms/types";

export default async function AdminServicesPage() {
  const { supabase } = await requireAdminOrRedirect();

  const { data } = await supabase
    .from("services")
    .select("*")
    .is("deleted_at", null)
    .order("service_kind", { ascending: true })
    .order("display_order", { ascending: true });

  return (
    <ServicesManager initialServices={(data ?? []) as DbServiceRow[]} />
  );
}
