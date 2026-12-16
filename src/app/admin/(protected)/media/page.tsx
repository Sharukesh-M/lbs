import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { MediaManager } from "@/components/admin/MediaManager";
import type { DbMediaAssetRow } from "@/lib/cms/types";

export default async function AdminMediaPage() {
  const { supabase } = await requireAdminOrRedirect();

  const { data } = await supabase
    .from("media_assets")
    .select("*")
    .order("created_at", { ascending: false });

  return <MediaManager initialAssets={(data ?? []) as DbMediaAssetRow[]} />;
}
