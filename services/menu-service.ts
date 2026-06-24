import { createClient } from "@/lib/supabase/server";

type MenuCategoryRow = {
  id: string;
  name: string;
  display_order: number | null;
};

type IngredientRow = {
  id: string;
  name: string;
  unit: string | null;
  cost_per_unit: number | string | null;
  is_active: boolean | null;
};

type MenuItemCostRow = {
  menu_item_id: string;
  name: string;
  selling_price: number | string | null;
  estimated_food_cost: number | string | null;
  estimated_profit: number | string | null;
  profit_margin_percent: number | string | null;
  is_available: boolean | null;
};

type MenuOverviewItemRow = {
  id: string;
  name: string;
  description: string | null;
  selling_price: number | string | null;
  image_url: string | null;
  is_available: boolean | null;
  is_popular: boolean | null;
  prep_time_minutes: number | null;
  rating: number | string | null;
  tag: string | null;
  category_id: string | null;
  menu_categories: { name: string } | { name: string }[] | null;
};

type RecipeSourceRow = {
  id: string;
  menu_item_id: string | null;
  ingredient_id: string | null;
  quantity: number | string | null;
  unit: string | null;
  wastage_percent: number | string | null;
  notes: string | null;
};

type RecipePageRow = {
  id: string;
  menuItemName: string;
  ingredientName: string;
  quantity: number | string;
  unit: string;
  wastagePercent: number | string | null;
  notes: string | null;
};

function isMissingTableError(
  error: { code?: string; message?: string },
  tableName: string
) {
  const message = error.message ?? "";

  return (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    message.includes(`public.${tableName}`) ||
    message.toLowerCase().includes("schema cache")
  );
}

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

  return (data ?? []) as MenuCategoryRow[];
}

export async function getIngredients() {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("ingredients")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as IngredientRow[];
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

  return (data ?? []) as MenuItemCostRow[];
}

export async function getMenuOverviewItems(categoryId?: string) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  let query = supabase
    .from("menu_items")
    .select(`
      id,
      name,
      description,
      selling_price,
      image_url,
      is_available,
      is_popular,
      prep_time_minutes,
      rating,
      tag,
      category_id,
      menu_categories (
        name
      )
    `)
    .eq("restaurant_id", restaurantId)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (categoryId && categoryId !== "all") {
    query = query.eq("category_id", categoryId);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as MenuOverviewItemRow[];
}

export async function getRecipesPageData(): Promise<{
  menuItems: MenuItemCostRow[];
  ingredients: IngredientRow[];
  recipeRows: RecipePageRow[];
}> {
  const [menuItems, ingredients] = await Promise.all([
    getMenuItemsWithCosts(),
    getIngredients(),
  ]);
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("menu_item_recipes")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("created_at", { ascending: false });

  if (error) {
    if (isMissingTableError(error, "menu_item_recipes")) {
      return { menuItems, ingredients, recipeRows: [] };
    }

    throw new Error(error.message);
  }

  const recipeSourceRows = (data ?? []) as RecipeSourceRow[];
  const menuItemNames = new Map(
    menuItems.map((item) => [item.menu_item_id, item.name])
  );
  const ingredientDetails = new Map(
    ingredients.map((ingredient) => [
      ingredient.id,
      { name: ingredient.name, unit: ingredient.unit },
    ])
  );

  const recipeRows = recipeSourceRows.map((row) => {
    const ingredient = row.ingredient_id
      ? ingredientDetails.get(row.ingredient_id)
      : null;

    return {
      id: row.id,
      menuItemName: row.menu_item_id
        ? menuItemNames.get(row.menu_item_id) ?? "Unknown menu item"
        : "Unknown menu item",
      ingredientName: ingredient?.name ?? "Unknown ingredient",
      quantity: row.quantity ?? 0,
      unit: row.unit ?? ingredient?.unit ?? "-",
      wastagePercent: row.wastage_percent,
      notes: row.notes,
    };
  });

  return { menuItems, ingredients, recipeRows };
}

export async function getMenuItemForEdit(menuItemId: string) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("menu_items")
    .select(`
      id,
      restaurant_id,
      category_id,
      name,
      description,
      selling_price,
      item_type,
      image_url,
      is_available,
      is_active,
      is_popular,
      prep_time_minutes,
      rating,
      tag
    `)
    .eq("id", menuItemId)
    .eq("restaurant_id", restaurantId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getCostingTemplatesPageData() {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const [
    menuItemsResult,
    templatesResult,
    templateSummaryResult,
    componentsResult,
    ingredientsResult,
  ] = await Promise.all([
    supabase
      .from("menu_items")
      .select("id, name, selling_price")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("name", { ascending: true }),

    supabase
      .from("costing_templates")
      .select("*")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),

    supabase
      .from("costing_template_summary")
      .select("*")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),

    supabase
      .from("costing_template_components")
      .select("*")
      .order("sort_order", { ascending: true }),

    supabase
      .from("ingredients")
      .select("id, name, unit, cost_per_unit")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("name", { ascending: true }),
  ]);

  if (menuItemsResult.error) throw new Error(menuItemsResult.error.message);
  if (templatesResult.error) throw new Error(templatesResult.error.message);
  if (templateSummaryResult.error) {
    throw new Error(templateSummaryResult.error.message);
  }
  if (componentsResult.error) throw new Error(componentsResult.error.message);
  if (ingredientsResult.error) throw new Error(ingredientsResult.error.message);

  const templates = templatesResult.data ?? [];
  const templateIds = new Set(templates.map((template) => template.id));

  const components = (componentsResult.data ?? []).filter((component) =>
    templateIds.has(component.template_id)
  );

  return {
    menuItems: menuItemsResult.data ?? [],
    templates,
    summaries: templateSummaryResult.data ?? [],
    components,
    ingredients: ingredientsResult.data ?? [],
  };
}

export async function getIngredientForEdit(ingredientId: string) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const { data, error } = await supabase
    .from("ingredients")
    .select(`
      id,
      restaurant_id,
      name,
      unit,
      cost_per_unit,
      is_active
    `)
    .eq("id", ingredientId)
    .eq("restaurant_id", restaurantId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getBatchRecipesPageData() {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const [
    menuItemsResult,
    ingredientsResult,
    batchRecipesResult,
    batchRecipeCostsResult,
    batchRecipeIngredientsResult,
  ] = await Promise.all([
    supabase
      .from("menu_items")
      .select("id, name, selling_price, is_active")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("name", { ascending: true }),

    supabase
      .from("ingredients")
      .select("id, name, unit, cost_per_unit, is_active")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("name", { ascending: true }),

    supabase
      .from("batch_recipes")
      .select("*")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),

    supabase
      .from("batch_recipe_costs")
      .select("*")
      .eq("restaurant_id", restaurantId)
      .eq("is_active", true)
      .order("created_at", { ascending: false }),

    supabase
      .from("batch_recipe_ingredients")
      .select("*")
      .order("created_at", { ascending: true }),
  ]);

  if (menuItemsResult.error) throw new Error(menuItemsResult.error.message);
  if (ingredientsResult.error) throw new Error(ingredientsResult.error.message);
  if (batchRecipesResult.error) throw new Error(batchRecipesResult.error.message);

  if (batchRecipeCostsResult.error) {
    throw new Error(batchRecipeCostsResult.error.message);
  }

  if (batchRecipeIngredientsResult.error) {
    throw new Error(batchRecipeIngredientsResult.error.message);
  }

  const menuItems = menuItemsResult.data ?? [];
  const ingredients = ingredientsResult.data ?? [];
  const batchRecipes = batchRecipesResult.data ?? [];
  const batchRecipeCosts = batchRecipeCostsResult.data ?? [];
  const rawBatchRecipeIngredients = batchRecipeIngredientsResult.data ?? [];

  const batchRecipeIds = new Set(batchRecipes.map((recipe) => recipe.id));
  const ingredientMap = new Map(ingredients.map((item) => [item.id, item]));

  const batchRecipeIngredients = rawBatchRecipeIngredients
    .filter((row) => batchRecipeIds.has(row.batch_recipe_id))
    .map((row) => {
      const ingredient = ingredientMap.get(row.ingredient_id);

      return {
        id: row.id,
        batch_recipe_id: row.batch_recipe_id,
        ingredient_id: row.ingredient_id,
        ingredient_name: ingredient?.name ?? "Unknown ingredient",
        ingredient_unit: ingredient?.unit ?? row.unit,
        cost_per_unit: ingredient?.cost_per_unit ?? 0,
        quantity: row.quantity,
        unit: row.unit,
        notes: row.notes,
      };
    });

  return {
    menuItems,
    ingredients,
    batchRecipes,
    batchRecipeCosts,
    batchRecipeIngredients,
  };
}
