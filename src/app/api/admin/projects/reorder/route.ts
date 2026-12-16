import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { jsonError, logAdminActivity, parseJsonBody } from "@/lib/cms/api-helpers";
import { revalidateCmsContent } from "@/lib/cms/revalidate";

const reorderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().uuid(),
        display_order: z.number().int().min(0),
      })
    )
    .min(1)
    .max(100),
});

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const rawBody = await parseJsonBody(request);
  const parsed = reorderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonError("Invalid order payload", 400);
  }

  for (const item of parsed.data.items) {
    const { error } = await auth.ctx.supabase
      .from("projects")
      .update({ display_order: item.display_order })
      .eq("id", item.id);

    if (error) return jsonError(error.message, 400);
  }

  await logAdminActivity(auth.ctx, {
    entity_type: "project",
    entity_title: "Project display order",
    action: "reorder",
  });

  revalidateCmsContent("projects");
  return NextResponse.json({ ok: true });
}
