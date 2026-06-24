import { requireUser } from "@/lib/auth/require-user";
import { hasPermission } from "@/lib/permissions/permissions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AuditLog, Json, Profile } from "@/types/database";

export type AuditLogWithActor = AuditLog & {
  actor_name: string;
};

export async function createAuditLog({
  restaurantId,
  userId,
  action,
  entityType,
  entityId,
  description,
  metadata,
}: {
  restaurantId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  description: string;
  metadata?: Json;
}) {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("audit_logs").insert({
    restaurant_id: restaurantId,
    user_id: userId,
    action,
    entity_type: entityType,
    entity_id: entityId ?? null,
    description,
    metadata: metadata ?? null,
  });

  if (error) {
    console.error("Failed to write audit log:", error.message);
  }
}

export async function getAuditLogs() {
  const current = await requireUser();

  if (!hasPermission(current.roleName, "audit.view") || !current.profile?.restaurant_id) {
    return { current, authorized: false, logs: [] as AuditLogWithActor[] };
  }

  const supabase = await createSupabaseServerClient();
  const { data: logs, error } = await supabase
    .from("audit_logs")
    .select("*")
    .eq("restaurant_id", current.profile.restaurant_id)
    .order("created_at", { ascending: false })
    .limit(100);

  const typedLogs = (logs ?? []) as AuditLog[];

  if (error || !typedLogs.length) {
    return { current, authorized: true, logs: [] as AuditLogWithActor[], error: error?.message };
  }

  const userIds = Array.from(new Set(typedLogs.map((log) => log.user_id).filter(Boolean))) as string[];
  let profiles: Profile[] = [];

  if (userIds.length) {
    const { data } = await supabase.from("profiles").select("*").in("id", userIds);
    profiles = data ?? [];
  }

  const profileNames = new Map(profiles.map((profile) => [profile.id, profile.full_name ?? "FoodHub user"]));

  return {
    current,
    authorized: true,
    logs: logs.map((log) => ({
      ...log,
      actor_name: log.user_id ? profileNames.get(log.user_id) ?? "FoodHub user" : "System",
    })),
  };
}
