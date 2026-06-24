import { redirect } from "next/navigation";
import type { AppRole } from "@/lib/permissions/permissions";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

type RoleRow = {
  id: string;
  name: AppRole;
  display_name: string;
};

export async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profileData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profileData) {
    redirect("/login");
  }

  const profile = profileData as Profile;
  let role: RoleRow | null = null;

  if (profile.role_id) {
    const { data: roleData } = await supabase
      .from("roles")
      .select("id, name, display_name")
      .eq("id", profile.role_id)
      .single();

    role = roleData as RoleRow | null;
  }

  return {
    user,
    profile,
    role,
    roleName: role?.name ?? null,
  };
}
