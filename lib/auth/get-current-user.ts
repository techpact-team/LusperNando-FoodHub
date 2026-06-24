import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/permissions/permissions";

export type CurrentUser = {
  userId: string;
  email: string | null;
  fullName: string;
  phone: string | null;
  role: AppRole;
  branchId: string | null;
  branchName: string | null;
};

type ProfileRow = {
  id: string;
  full_name: string;
  phone: string | null;
  role_id: string | null;
  branch_id: string | null;
  status: "active" | "inactive" | "suspended";
};

type RoleRow = {
  id: string;
  name: AppRole;
  display_name: string;
};

type BranchRow = {
  id: string;
  name: string;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return null;
  }

  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, phone, role_id, branch_id, status")
    .eq("id", user.id)
    .single();

  if (profileError || !profileData) {
    return null;
  }

  const profile = profileData as ProfileRow;

  if (profile.status !== "active") {
    return null;
  }

  if (!profile.role_id) {
    return null;
  }

  const { data: roleData, error: roleError } = await supabase
    .from("roles")
    .select("id, name, display_name")
    .eq("id", profile.role_id)
    .single();

  if (roleError || !roleData) {
    return null;
  }

  const role = roleData as RoleRow;

  let branchName: string | null = null;

  if (profile.branch_id) {
    const { data: branchData } = await supabase
      .from("branches")
      .select("id, name")
      .eq("id", profile.branch_id)
      .single();

    if (branchData) {
      const branch = branchData as BranchRow;
      branchName = branch.name;
    }
  }

  return {
    userId: user.id,
    email: user.email ?? null,
    fullName: profile.full_name,
    phone: profile.phone,
    role: role.name,
    branchId: profile.branch_id,
    branchName,
  };
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}
