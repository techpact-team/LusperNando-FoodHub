import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/require-user";
import { hasAnyPermission, hasPermission } from "@/lib/permissions/permissions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createAuditLog } from "@/services/audit-service";
import type { Branch, Profile, Role, Staff } from "@/types/database";

type SupabaseServerClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

export type StaffPageData = {
  current: Awaited<ReturnType<typeof requireUser>>;
  authorized: boolean;
  canManage: boolean;
  staff: Staff[];
  branches: Branch[];
  profiles: Profile[];
  roles: Role[];
  error?: string;
};

function readText(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
}

function readNumber(formData: FormData, key: string) {
  const value = readText(formData, key);
  if (!value) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function readStaffStatus(formData: FormData) {
  const value = readText(formData, "employment_status");
  if (value === "inactive" || value === "dismissed") return value;
  return "active";
}

function redirectWithStaffError(message: string): never {
  redirect(`/dashboard/staff?error=${encodeURIComponent(message)}`);
}

async function ensureBranchId(supabase: SupabaseServerClient, restaurantId: string, branchId: string | null) {
  if (!branchId) return null;

  const { data, error } = await supabase
    .from("branches")
    .select("id")
    .eq("id", branchId)
    .eq("restaurant_id", restaurantId)
    .maybeSingle();

  if (error || !data) {
    redirectWithStaffError("Selected branch is not available for this restaurant.");
  }

  return data.id;
}

async function ensureProfileId(supabase: SupabaseServerClient, restaurantId: string, profileId: string | null) {
  if (!profileId) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", profileId)
    .eq("restaurant_id", restaurantId)
    .maybeSingle();

  if (error || !data) {
    redirectWithStaffError("Selected login profile is not available for this restaurant.");
  }

  return data.id;
}

async function ensureRoleId(supabase: SupabaseServerClient, roleId: string | null) {
  if (!roleId) return null;

  const { data, error } = await supabase.from("roles").select("id").eq("id", roleId).maybeSingle();

  if (error || !data) {
    redirectWithStaffError("Selected role is not available.");
  }

  return data.id;
}

async function updateLinkedProfile({
  supabase,
  profileId,
  branchId,
  roleId,
}: {
  supabase: SupabaseServerClient;
  profileId: string | null;
  branchId: string | null;
  roleId: string | null;
}) {
  if (!profileId) return;

  const payload: { branch_id?: string | null; role_id?: string | null } = {};

  if (branchId !== undefined) payload.branch_id = branchId;
  if (roleId) payload.role_id = roleId;

  if (!Object.keys(payload).length) return;

  const { error } = await supabase.from("profiles").update(payload).eq("id", profileId);

  if (error) {
    redirectWithStaffError(error.message);
  }
}

export async function getStaffPageData(): Promise<StaffPageData> {
  const current = await requireUser();
  const canManage = hasPermission(current.roleName, "staff.manage");
  const authorized = hasAnyPermission(current.roleName, ["staff.view", "staff.manage"]);

  if (!authorized || !current.profile?.restaurant_id) {
    return {
      current,
      authorized: false,
      canManage,
      staff: [],
      branches: [],
      profiles: [],
      roles: [],
    };
  }

  const restaurantId = current.profile.restaurant_id;
  const supabase = await createSupabaseServerClient();

  const [{ data: staff, error: staffError }, { data: branches, error: branchError }] = await Promise.all([
    supabase.from("staff").select("*").eq("restaurant_id", restaurantId).order("created_at", { ascending: false }),
    supabase.from("branches").select("*").eq("restaurant_id", restaurantId).order("name", { ascending: true }),
  ]);

  let profiles: Profile[] = [];
  let roles: Role[] = [];

  if (canManage) {
    const [{ data: profileRows }, { data: roleRows }] = await Promise.all([
      supabase.from("profiles").select("*").eq("restaurant_id", restaurantId).order("full_name", { ascending: true }),
      supabase.from("roles").select("*").order("display_name", { ascending: true }),
    ]);
    profiles = profileRows ?? [];
    roles = roleRows ?? [];
  }

  return {
    current,
    authorized: true,
    canManage,
    staff: staff ?? [],
    branches: branches ?? [],
    profiles,
    roles,
    error: staffError?.message ?? branchError?.message,
  };
}

export async function createStaffAction(formData: FormData) {
  "use server";

  const current = await requireUser();

  if (!hasPermission(current.roleName, "staff.manage") || !current.profile?.restaurant_id) {
    redirectWithStaffError("You do not have permission to create staff records.");
  }

  const restaurantId = current.profile.restaurant_id;
  const fullName = readText(formData, "full_name");

  if (!fullName) {
    redirectWithStaffError("Staff full name is required.");
  }

  const supabase = await createSupabaseServerClient();
  const branchId = await ensureBranchId(supabase, restaurantId, readText(formData, "branch_id"));
  const profileId = await ensureProfileId(supabase, restaurantId, readText(formData, "profile_id"));
  const roleId = await ensureRoleId(supabase, readText(formData, "role_id"));

  const payload = {
    restaurant_id: restaurantId,
    branch_id: branchId,
    profile_id: profileId,
    full_name: fullName,
    phone: readText(formData, "phone"),
    position: readText(formData, "position"),
    employment_status: readStaffStatus(formData),
    start_date: readText(formData, "start_date"),
    salary: readNumber(formData, "salary"),
    notes: readText(formData, "notes"),
  };

  const { data, error } = await supabase.from("staff").insert(payload).select("id").single();

  if (error) {
    redirectWithStaffError(error.message);
  }

  await updateLinkedProfile({ supabase, profileId, branchId, roleId });

  await createAuditLog({
    restaurantId,
    userId: current.user.id,
    action: "staff.created",
    entityType: "staff",
    entityId: data.id,
    description: `${fullName} was added to the staff register.`,
    metadata: { full_name: fullName, position: payload.position, employment_status: payload.employment_status },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/staff");
  redirect("/dashboard/staff?saved=created");
}

export async function updateStaffAction(formData: FormData) {
  "use server";

  const current = await requireUser();

  if (!hasPermission(current.roleName, "staff.manage") || !current.profile?.restaurant_id) {
    redirectWithStaffError("You do not have permission to update staff records.");
  }

  const restaurantId = current.profile.restaurant_id;
  const staffId = readText(formData, "staff_id");
  const fullName = readText(formData, "full_name");

  if (!staffId || !fullName) {
    redirectWithStaffError("Staff record and full name are required.");
  }

  const supabase = await createSupabaseServerClient();
  const branchId = await ensureBranchId(supabase, restaurantId, readText(formData, "branch_id"));
  const profileId = await ensureProfileId(supabase, restaurantId, readText(formData, "profile_id"));
  const roleId = await ensureRoleId(supabase, readText(formData, "role_id"));

  const payload = {
    branch_id: branchId,
    profile_id: profileId,
    full_name: fullName,
    phone: readText(formData, "phone"),
    position: readText(formData, "position"),
    employment_status: readStaffStatus(formData),
    start_date: readText(formData, "start_date"),
    salary: readNumber(formData, "salary"),
    notes: readText(formData, "notes"),
  };

  const { error } = await supabase
    .from("staff")
    .update(payload)
    .eq("id", staffId)
    .eq("restaurant_id", restaurantId)
    .select("id")
    .single();

  if (error) {
    redirectWithStaffError(error.message);
  }

  await updateLinkedProfile({ supabase, profileId, branchId, roleId });

  await createAuditLog({
    restaurantId,
    userId: current.user.id,
    action: "staff.updated",
    entityType: "staff",
    entityId: staffId,
    description: `${fullName} staff details were updated.`,
    metadata: { full_name: fullName, position: payload.position, employment_status: payload.employment_status },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/staff");
  redirect("/dashboard/staff?saved=updated");
}

export async function deactivateStaffAction(formData: FormData) {
  "use server";

  const current = await requireUser();

  if (!hasPermission(current.roleName, "staff.manage") || !current.profile?.restaurant_id) {
    redirectWithStaffError("You do not have permission to deactivate staff records.");
  }

  const staffId = readText(formData, "staff_id");

  if (!staffId) {
    redirectWithStaffError("Staff record is required.");
  }

  const restaurantId = current.profile.restaurant_id;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("staff")
    .update({ employment_status: "inactive" })
    .eq("id", staffId)
    .eq("restaurant_id", restaurantId)
    .select("id, full_name")
    .single();

  if (error) {
    redirectWithStaffError(error.message);
  }

  await createAuditLog({
    restaurantId,
    userId: current.user.id,
    action: "staff.deactivated",
    entityType: "staff",
    entityId: staffId,
    description: `${data.full_name} was deactivated.`,
    metadata: { employment_status: "inactive" },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/staff");
  redirect("/dashboard/staff?saved=deactivated");
}
