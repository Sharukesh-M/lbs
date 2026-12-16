import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import type { DbProjectRow } from "@/lib/cms/types";

export default async function AdminProjectsPage() {
  const { supabase } = await requireAdminOrRedirect();

  const [activeRes, trashRes] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .is("deleted_at", null)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("projects")
      .select("*")
      .not("deleted_at", "is", null)
      .order("deleted_at", { ascending: false }),
  ]);

  return (
    <ProjectsManager
      initialProjects={(activeRes.data ?? []) as DbProjectRow[]}
      initialTrash={(trashRes.data ?? []) as DbProjectRow[]}
    />
  );
}
