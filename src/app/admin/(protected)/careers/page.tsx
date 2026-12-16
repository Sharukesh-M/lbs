import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { CareersManager } from "@/components/admin/CareersManager";
import type { DbCareerRow } from "@/lib/cms/types";

export default async function AdminCareersPage() {
  const { supabase } = await requireAdminOrRedirect();

  const { data } = await supabase
    .from("career_opportunities")
    .select("*")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  return <CareersManager initialCareers={(data ?? []) as DbCareerRow[]} />;
}
