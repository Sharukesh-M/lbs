import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { PagesManager } from "@/components/admin/PagesManager";
import type { DbPageContentRow } from "@/lib/cms/types";

export default async function AdminPagesPage() {
  const { supabase } = await requireAdminOrRedirect();

  const { data } = await supabase
    .from("page_content")
    .select("*")
    .order("page_key", { ascending: true })
    .order("display_order", { ascending: true });

  return (
    <PagesManager initialSections={(data ?? []) as DbPageContentRow[]} />
  );
}
