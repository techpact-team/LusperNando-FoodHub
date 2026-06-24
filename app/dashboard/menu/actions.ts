"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getFoodHubRestaurantId } from "@/services/menu-service";

const allowedUnits = [
  "kg",
  "g",
  "litre",
  "ml",
  "piece",
  "portion",
  "crate",
  "packet",
  "cup",
  "spoon",
];

const allowedBatchUnits = [
  "kg",
  "g",
  "litre",
  "ml",
  "piece",
  "portion",
  "crate",
  "packet",
  "cup",
  "spoon",
  "bag",
  "bucket",
  "plate",
  "tray",
  "batch",
];

export async function createIngredient(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const name = String(formData.get("name") || "").trim();
  const unit = String(formData.get("unit") || "").trim();
  const costPerUnit = Number(formData.get("cost_per_unit") || 0);

  if (!name) {
    throw new Error("Ingredient name is required.");
  }

  if (!allowedUnits.includes(unit)) {
    throw new Error("Invalid unit selected.");
  }

  if (costPerUnit < 0) {
    throw new Error("Cost per unit cannot be negative.");
  }

  const { error } = await supabase.from("ingredients").insert({
    restaurant_id: restaurantId,
    name,
    unit,
    cost_per_unit: costPerUnit,
    is_active: true,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "ingredient.created",
    entity_type: "ingredient",
    description: `Created ingredient: ${name}`,
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/ingredients");
}

export async function createMenuItem(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const categoryId = String(formData.get("category_id") || "").trim();
  const sellingPrice = Number(formData.get("selling_price") || 0);
  const itemType = String(formData.get("item_type") || "main_meal").trim();

  const imageUrl = String(formData.get("image_url") || "").trim();
  const prepTimeMinutes = Number(formData.get("prep_time_minutes") || 15);
  const isPopular = formData.get("is_popular") === "on";
  const tag = String(formData.get("tag") || "").trim();

  if (!name) {
    throw new Error("Menu item name is required.");
  }

  if (sellingPrice < 0) {
    throw new Error("Selling price cannot be negative.");
  }

  const { error } = await supabase.from("menu_items").insert({
    restaurant_id: restaurantId,
    category_id: categoryId || null,
    name,
    description,
    selling_price: sellingPrice,
    item_type: itemType,
    image_url: imageUrl || null,
    prep_time_minutes: prepTimeMinutes,
    is_popular: isPopular,
    tag: tag || null,
    is_available: true,
    is_active: true,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "menu_item.created",
    entity_type: "menu_item",
    description: `Created menu item: ${name}`,
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
}

export async function toggleMenuItemAvailability(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const menuItemId = String(formData.get("menu_item_id") || "").trim();
  const currentStatus = String(formData.get("current_status") || "false") === "true";

  if (!menuItemId) {
    throw new Error("Menu item is required.");
  }

  const { error } = await supabase
    .from("menu_items")
    .update({ is_available: !currentStatus })
    .eq("id", menuItemId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: !currentStatus ? "menu_item.available" : "menu_item.unavailable",
    entity_type: "menu_item",
    description: !currentStatus
      ? "Marked menu item as available"
      : "Marked menu item as unavailable",
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
}

export async function deactivateMenuItem(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const menuItemId = String(formData.get("menu_item_id") || "").trim();

  if (!menuItemId) {
    throw new Error("Menu item is required.");
  }

  const { error } = await supabase
    .from("menu_items")
    .update({ is_active: false })
    .eq("id", menuItemId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "menu_item.deactivated",
    entity_type: "menu_item",
    description: "Deactivated menu item",
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
}

export async function createRecipeLine(formData: FormData) {
  const supabase = await createClient();

  const menuItemId = String(formData.get("menu_item_id") || "").trim();
  const ingredientId = String(formData.get("ingredient_id") || "").trim();
  const quantity = Number(formData.get("quantity") || 0);
  const unit = String(formData.get("unit") || "").trim();
  const wastagePercent = Number(formData.get("wastage_percent") || 0);
  const notes = String(formData.get("notes") || "").trim();

  if (!menuItemId) {
    throw new Error("Menu item is required.");
  }

  if (!ingredientId) {
    throw new Error("Ingredient is required.");
  }

  if (quantity <= 0) {
    throw new Error("Quantity must be greater than zero.");
  }

  if (!allowedUnits.includes(unit)) {
    throw new Error("Invalid unit selected.");
  }

  const { error } = await supabase.from("recipe_ingredients").insert({
    menu_item_id: menuItemId,
    ingredient_id: ingredientId,
    quantity,
    unit,
    wastage_percent: wastagePercent,
    notes: notes || null,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "recipe_line.created",
    entity_type: "recipe_ingredient",
    description: "Created recipe portion line",
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
  revalidatePath("/dashboard/menu/recipes");
}

export async function updateMenuItem(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const menuItemId = String(formData.get("menu_item_id") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const categoryId = String(formData.get("category_id") || "").trim();
  const sellingPrice = Number(formData.get("selling_price") || 0);
  const itemType = String(formData.get("item_type") || "main_meal").trim();

  const imageUrl = String(formData.get("image_url") || "").trim();
  const prepTimeMinutes = Number(formData.get("prep_time_minutes") || 15);
  const isPopular = formData.get("is_popular") === "on";
  const isAvailable = formData.get("is_available") === "on";
  const tag = String(formData.get("tag") || "").trim();

  if (!menuItemId) {
    throw new Error("Menu item ID is required.");
  }

  if (!name) {
    throw new Error("Menu item name is required.");
  }

  if (sellingPrice < 0) {
    throw new Error("Selling price cannot be negative.");
  }

  const allowedItemTypes = ["main_meal", "drink", "extra", "side", "other"];

  if (!allowedItemTypes.includes(itemType)) {
    throw new Error("Invalid item type selected.");
  }

  const { error } = await supabase
    .from("menu_items")
    .update({
      category_id: categoryId || null,
      name,
      description,
      selling_price: sellingPrice,
      item_type: itemType,
      image_url: imageUrl || null,
      prep_time_minutes: prepTimeMinutes,
      is_popular: isPopular,
      is_available: isAvailable,
      tag: tag || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", menuItemId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "menu_item.updated",
    entity_type: "menu_item",
    entity_id: menuItemId,
    description: `Updated menu item: ${name}`,
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
  revalidatePath(`/dashboard/menu/items/${menuItemId}/edit`);

  redirect("/dashboard/menu/items");
}

export async function updateIngredient(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const ingredientId = String(formData.get("ingredient_id") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const unit = String(formData.get("unit") || "").trim();
  const costPerUnit = Number(formData.get("cost_per_unit") || 0);

  if (!ingredientId) {
    throw new Error("Ingredient ID is required.");
  }

  if (!name) {
    throw new Error("Ingredient name is required.");
  }

  if (!allowedUnits.includes(unit)) {
    throw new Error("Invalid unit selected.");
  }

  if (costPerUnit < 0) {
    throw new Error("Cost per unit cannot be negative.");
  }

  const { error } = await supabase
    .from("ingredients")
    .update({
      name,
      unit,
      cost_per_unit: costPerUnit,
      updated_at: new Date().toISOString(),
    })
    .eq("id", ingredientId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "ingredient.updated",
    entity_type: "ingredient",
    description: `Updated ingredient: ${name}`,
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/ingredients");
  revalidatePath(`/dashboard/menu/ingredients/${ingredientId}/edit`);

  redirect("/dashboard/menu/ingredients");
}



export async function deactivateIngredient(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const ingredientId = String(formData.get("ingredient_id") || "").trim();

  if (!ingredientId) {
    throw new Error("Ingredient ID is required.");
  }

  const { error } = await supabase
    .from("ingredients")
    .update({
      is_active: false,
      updated_at: new Date().toISOString(),
    })
    .eq("id", ingredientId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "ingredient.deactivated",
    entity_type: "ingredient",
    description: "Ingredient deactivated",
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/ingredients");
}

export async function createBatchRecipe(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const menuItemId = String(formData.get("menu_item_id") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const batchQuantity = Number(formData.get("batch_quantity") || 0);
  const batchUnit = String(formData.get("batch_unit") || "kg").trim();
  const intermediateYieldQuantity = Number(
    formData.get("intermediate_yield_quantity") || 0
  );
  const intermediateYieldUnit = String(
    formData.get("intermediate_yield_unit") || ""
  ).trim();
  const portionsPerIntermediate = Number(
    formData.get("portions_per_intermediate") || 0
  );
  let expectedYieldQuantity = Number(
    formData.get("expected_yield_quantity") || 0
  );
  const yieldUnit = String(formData.get("yield_unit") || "plate").trim();
  const wastagePercent = Number(formData.get("wastage_percent") || 0);
  const gasCost = Number(formData.get("gas_cost") || 0);
  const packagingCost = Number(formData.get("packaging_cost") || 0);
  const otherCost = Number(formData.get("other_cost") || 0);
  const notes = String(formData.get("notes") || "").trim();

  if (
    expectedYieldQuantity <= 0 &&
    intermediateYieldQuantity > 0 &&
    portionsPerIntermediate > 0
  ) {
    expectedYieldQuantity =
      intermediateYieldQuantity * portionsPerIntermediate;
  }

  if (!menuItemId) {
    throw new Error("Menu item is required.");
  }

  if (!name) {
    throw new Error("Batch recipe name is required.");
  }

  if (batchQuantity <= 0) {
    throw new Error("Batch quantity must be greater than zero.");
  }

  if (!allowedBatchUnits.includes(batchUnit)) {
    throw new Error("Invalid batch unit selected.");
  }

  if (expectedYieldQuantity <= 0) {
    throw new Error("Expected yield must be greater than zero.");
  }

  if (!allowedBatchUnits.includes(yieldUnit)) {
    throw new Error("Invalid yield unit selected.");
  }

  const { error } = await supabase.from("batch_recipes").insert({
    restaurant_id: restaurantId,
    menu_item_id: menuItemId,
    name,
    batch_quantity: batchQuantity,
    batch_unit: batchUnit,
    intermediate_yield_quantity:
      intermediateYieldQuantity > 0 ? intermediateYieldQuantity : null,
    intermediate_yield_unit: intermediateYieldUnit || null,
    portions_per_intermediate:
      portionsPerIntermediate > 0 ? portionsPerIntermediate : null,
    expected_yield_quantity: expectedYieldQuantity,
    yield_unit: yieldUnit,
    wastage_percent: wastagePercent,
    gas_cost: gasCost,
    packaging_cost: packagingCost,
    other_cost: otherCost,
    notes: notes || null,
    is_active: true,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "batch_recipe.created",
    entity_type: "batch_recipe",
    description: `Created batch recipe: ${name}`,
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/batch-recipes");
  revalidatePath("/dashboard/menu/items");
}

export async function addBatchRecipeIngredient(formData: FormData) {
  const supabase = await createClient();

  const batchRecipeId = String(formData.get("batch_recipe_id") || "").trim();
  const ingredientId = String(formData.get("ingredient_id") || "").trim();
  const quantity = Number(formData.get("quantity") || 0);
  const unit = String(formData.get("unit") || "").trim();
  const notes = String(formData.get("notes") || "").trim();

  if (!batchRecipeId) {
    throw new Error("Batch recipe is required.");
  }

  if (!ingredientId) {
    throw new Error("Ingredient is required.");
  }

  if (quantity <= 0) {
    throw new Error("Quantity must be greater than zero.");
  }

  if (!allowedUnits.includes(unit)) {
    throw new Error("Invalid ingredient unit selected.");
  }

  const { data: ingredient, error: ingredientError } = await supabase
    .from("ingredients")
    .select("id, name, unit")
    .eq("id", ingredientId)
    .single();

  if (ingredientError || !ingredient) {
    throw new Error("Ingredient not found.");
  }

  if (ingredient.unit !== unit) {
    throw new Error(
      `Unit mismatch. ${ingredient.name} is costed in ${ingredient.unit}, so the batch recipe must also use ${ingredient.unit}.`
    );
  }

  const { error } = await supabase.from("batch_recipe_ingredients").insert({
    batch_recipe_id: batchRecipeId,
    ingredient_id: ingredientId,
    quantity,
    unit,
    notes: notes || null,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "batch_recipe_ingredient.added",
    entity_type: "batch_recipe_ingredient",
    description: "Added ingredient to batch recipe",
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/batch-recipes");
  revalidatePath("/dashboard/menu/items");
}

export async function deactivateBatchRecipe(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const batchRecipeId = String(formData.get("batch_recipe_id") || "").trim();

  if (!batchRecipeId) {
    throw new Error("Batch recipe ID is required.");
  }

  const { error } = await supabase
    .from("batch_recipes")
    .update({
      is_active: false,
      updated_at: new Date().toISOString(),
    })
    .eq("id", batchRecipeId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "batch_recipe.deactivated",
    entity_type: "batch_recipe",
    description: "Batch recipe deactivated",
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/batch-recipes");
  revalidatePath("/dashboard/menu/items");
}

export async function createCostingTemplate(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const menuItemId = String(formData.get("menu_item_id") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();

  const yieldMethod = String(formData.get("yield_method") || "direct").trim();

  const intermediateQuantity = Number(
    formData.get("intermediate_quantity") || 0
  );
  const intermediateUnit = String(
    formData.get("intermediate_unit") || ""
  ).trim();
  const portionsPerIntermediate = Number(
    formData.get("portions_per_intermediate") || 0
  );

  let expectedPortions = Number(formData.get("expected_portions") || 0);

  if (
    yieldMethod === "intermediate" &&
    expectedPortions <= 0 &&
    intermediateQuantity > 0 &&
    portionsPerIntermediate > 0
  ) {
    expectedPortions = intermediateQuantity * portionsPerIntermediate;
  }

  const portionUnit = String(formData.get("portion_unit") || "plate").trim();
  const wastagePercent = Number(formData.get("wastage_percent") || 0);

  if (!menuItemId) {
    throw new Error("Menu item is required.");
  }

  if (!name) {
    throw new Error("Template name is required.");
  }

  if (!["direct", "intermediate"].includes(yieldMethod)) {
    throw new Error("Invalid yield method.");
  }

  if (expectedPortions <= 0) {
    throw new Error("Expected portions must be greater than zero.");
  }

  const { error } = await supabase.from("costing_templates").insert({
    restaurant_id: restaurantId,
    menu_item_id: menuItemId,
    name,
    description: description || null,
    yield_method: yieldMethod,
    expected_portions: expectedPortions,
    intermediate_quantity:
      intermediateQuantity > 0 ? intermediateQuantity : null,
    intermediate_unit: intermediateUnit || null,
    portions_per_intermediate:
      portionsPerIntermediate > 0 ? portionsPerIntermediate : null,
    portion_unit: portionUnit || "plate",
    wastage_percent: wastagePercent,
    is_active: true,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "costing_template.created",
    entity_type: "costing_template",
    description: `Created costing template: ${name}`,
  });

  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
  revalidatePath("/dashboard/menu/costing-templates");
}

export async function addCostingComponent(formData: FormData) {
  const supabase = await createClient();

  const templateId = String(formData.get("template_id") || "").trim();
  const componentName = String(formData.get("component_name") || "").trim();
  const costMethod = String(formData.get("cost_method") || "direct").trim();

  const directAmount = Number(formData.get("direct_amount") || 0);
  const quantity = Number(formData.get("quantity") || 0);
  const unit = String(formData.get("unit") || "").trim();
  const costPerUnit = Number(formData.get("cost_per_unit") || 0);

  const linkedIngredientId = String(
    formData.get("linked_ingredient_id") || ""
  ).trim();

  const includeInStockTracking =
    formData.get("include_in_stock_tracking") === "on";

  const notes = String(formData.get("notes") || "").trim();

  if (!templateId) {
    throw new Error("Costing template is required.");
  }

  if (!componentName) {
    throw new Error("Component name is required.");
  }

  if (!["direct", "quantity_unit"].includes(costMethod)) {
    throw new Error("Invalid cost method.");
  }

  if (costMethod === "direct" && directAmount <= 0) {
    throw new Error("Direct amount must be greater than zero.");
  }

  if (costMethod === "quantity_unit") {
    if (quantity <= 0) {
      throw new Error("Quantity must be greater than zero.");
    }

    if (costPerUnit <= 0) {
      throw new Error("Cost per unit must be greater than zero.");
    }
  }

  const { error } = await supabase.from("costing_template_components").insert({
    template_id: templateId,
    component_name: componentName,
    cost_method: costMethod,
    direct_amount: costMethod === "direct" ? directAmount : 0,
    quantity: costMethod === "quantity_unit" ? quantity : null,
    unit: costMethod === "quantity_unit" ? unit || null : null,
    cost_per_unit: costMethod === "quantity_unit" ? costPerUnit : null,
    linked_ingredient_id: linkedIngredientId || null,
    include_in_stock_tracking: includeInStockTracking,
    notes: notes || null,
  });

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "costing_component.added",
    entity_type: "costing_template_component",
    description: `Added costing component: ${componentName}`,
  });

  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
  revalidatePath("/dashboard/menu/costing-templates");
}

export async function deactivateCostingTemplate(formData: FormData) {
  const supabase = await createClient();
  const restaurantId = await getFoodHubRestaurantId();

  const templateId = String(formData.get("template_id") || "").trim();

  if (!templateId) {
    throw new Error("Template ID is required.");
  }

  const { error } = await supabase
    .from("costing_templates")
    .update({
      is_active: false,
      updated_at: new Date().toISOString(),
    })
    .eq("id", templateId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "costing_template.deactivated",
    entity_type: "costing_template",
    description: "Costing template deactivated",
  });

  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
  revalidatePath("/dashboard/menu/costing-templates");
}

export async function deleteCostingComponent(formData: FormData) {
  const supabase = await createClient();

  const componentId = String(formData.get("component_id") || "").trim();

  if (!componentId) {
    throw new Error("Component ID is required.");
  }

  const { error } = await supabase
    .from("costing_template_components")
    .delete()
    .eq("id", componentId);

  if (error) {
    throw new Error(error.message);
  }

  await supabase.from("audit_logs").insert({
    user_id: null,
    action: "costing_component.deleted",
    entity_type: "costing_template_component",
    description: "Deleted costing component",
  });

  revalidatePath("/dashboard/menu");
  revalidatePath("/dashboard/menu/items");
  revalidatePath("/dashboard/menu/costing-templates");
}
