import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { TeamManager } from "@/components/admin/TeamManager";
import type { DbTeamMemberRow } from "@/lib/cms/types";

export default async function AdminTeamPage() {
  const { supabase } = await requireAdminOrRedirect();

  const { data } = await supabase
    .from("team_members")
    .select("*")
    .is("deleted_at", null)
    .order("display_order", { ascending: true });

  return <TeamManager initialMembers={(data ?? []) as DbTeamMemberRow[]} />;
}
