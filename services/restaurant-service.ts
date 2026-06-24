import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/require-user";
import { hasPermission } from "@/lib/permissions/permissions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createAuditLog } from "@/services/audit-service";

function readText(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
}

function redirectWithRestaurantError(message: string): never {
  redirect(`/dashboard/restaurant?error=${encodeURIComponent(message)}`);
}

export async function getRestaurantProfilePageData() {
  const current = await requireUser();

  if (!hasPermission(current.roleName, "restaurant.manage")) {
    return { current, authorized: false };
  }

  return { current, authorized: true };
}

export async function updateRestaurantProfileAction(formData: FormData) {
  "use server";

  const current = await requireUser();

  if (!hasPermission(current.roleName, "restaurant.manage")) {
    redirectWithRestaurantError("You do not have permission to update the restaurant profile.");
  }

  const restaurantId = current.profile?.restaurant_id;

  if (!restaurantId) {
    redirectWithRestaurantError("Your profile is not linked to a restaurant yet.");
  }

  const name = readText(formData, "name");

  if (!name) {
    redirectWithRestaurantError("Restaurant name is required.");
  }

  const payload = {
    name,
    legal_name: readText(formData, "legal_name"),
    phone: readText(formData, "phone"),
    email: readText(formData, "email"),
    address: readText(formData, "address"),
    currency: readText(formData, "currency") ?? "NGN",
    timezone: readText(formData, "timezone") ?? "Africa/Lagos",
    logo_url: readText(formData, "logo_url"),
  };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("restaurants").update(payload).eq("id", restaurantId).select("id").single();

  if (error) {
    redirectWithRestaurantError(error.message);
  }

  await createAuditLog({
    restaurantId,
    userId: current.user.id,
    action: "restaurant.updated",
    entityType: "restaurant",
    entityId: restaurantId,
    description: "Restaurant profile details were updated.",
    metadata: { fields: Object.keys(payload) },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/restaurant");
  redirect("/dashboard/restaurant?saved=restaurant");
}
