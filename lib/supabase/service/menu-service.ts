import { createClient } from "@/lib/supabase/server";

export async function getFoodHubRestaurantId() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("restaurants")
    .select("id")
    .eq("name", "Luspernando Food Hub")
    .single();

  if (error || !data) {
    throw new Error("Luspernando Food Hub restaurant record not found.");
  }

  return data.id as string;
}

export async function getMenuCategories() {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("menu_categories")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("display_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getIngredients() {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getMenuItemsWithCosts() {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("menu_item_costs")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}