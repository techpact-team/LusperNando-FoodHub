import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  CircleDollarSign,
  Package,
  Plus,
  Scale,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  addBatchRecipeIngredient,
  createBatchRecipe,
  deactivateBatchRecipe,
} from "@/app/dashboard/menu/actions";
import { getBatchRecipesPageData } from "@/services/menu-service";

export const dynamic = "force-dynamic";

export default async function BatchRecipesPage() {
  const {
    menuItems,
    ingredients,
    batchRecipes,
    batchRecipeCosts,
    batchRecipeIngredients,
  } = await getBatchRecipesPageData();

  const ingredientRowsByRecipe = new Map<string, typeof batchRecipeIngredients>();

  for (const row of batchRecipeIngredients) {
    const existing = ingredientRowsByRecipe.get(row.batch_recipe_id) ?? [];
    existing.push(row);
    ingredientRowsByRecipe.set(row.batch_recipe_id, existing);
  }

  const totalExpectedProfit = batchRecipeCosts.reduce((total, recipe) => {
    return total + Number(recipe.expected_profit ?? 0);
  }, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Batch Costing"
        title="Batch Recipe Costing"
        description="Calculate true cost per plate from bulk ingredients, oil, gas, cabbage, wastage and expected yield."
        icon={<Calculator size={28} />}
        action={
          <Link
            href="/dashboard/menu"
            className="flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-5 py-3 text-sm font-extrabold text-gray-700 hover:bg-orange-50"
          >
            <ArrowLeft size={17} />
            Back to Menu
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-500">Batch Recipes</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                {batchRecipes.length}
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <Package size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-500">Ingredients</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                {ingredients.length}
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <Scale size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-500">
                Expected Batch Profit
              </p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                MWK {Math.round(totalExpectedProfit).toLocaleString()}
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600">
              <CircleDollarSign size={22} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <form
          action={createBatchRecipe}
          className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-extrabold text-gray-950">
                Create Batch Recipe
              </h3>
              <p className="mt-1 text-sm font-medium text-gray-500">
                Example: Chips 50kg bag batch or Rice 50kg bag batch.
              </p>
            </div>
            <Plus className="text-orange-500" size={22} />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="text-sm font-bold text-gray-700">
                Menu Item
              </label>
              <select
                name="menu_item_id"
                required
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              >
                <option value="">Select menu item</option>
                {menuItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} - MWK{" "}
                    {Number(item.selling_price ?? 0).toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Batch Name
              </label>
              <input
                name="name"
                required
                placeholder="Example: Chips 50kg Batch"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Batch Quantity
              </label>
              <input
                name="batch_quantity"
                type="number"
                min="0"
                step="0.001"
                required
                placeholder="Example: 50"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Batch Unit
              </label>
              <select
                name="batch_unit"
                defaultValue="kg"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              >
                <option value="kg">kg</option>
                <option value="litre">litre</option>
                <option value="piece">piece</option>
                <option value="bag">bag</option>
                <option value="bucket">bucket</option>
                <option value="batch">batch</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Intermediate Yield
              </label>
              <input
                name="intermediate_yield_quantity"
                type="number"
                min="0"
                step="0.001"
                placeholder="Example: 24"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
              <p className="mt-1 text-xs font-semibold text-gray-400">
                Example: 24 buckets from 50kg bag.
              </p>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Intermediate Unit
              </label>
              <input
                name="intermediate_yield_unit"
                placeholder="Example: bucket"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Portions Per Intermediate
              </label>
              <input
                name="portions_per_intermediate"
                type="number"
                min="0"
                step="0.001"
                placeholder="Example: 8"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
              <p className="mt-1 text-xs font-semibold text-gray-400">
                24 buckets x 8 plates = 192 plates.
              </p>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Expected Yield
              </label>
              <input
                name="expected_yield_quantity"
                type="number"
                min="0"
                step="0.001"
                placeholder="Optional if using bucket method"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Yield Unit
              </label>
              <select
                name="yield_unit"
                defaultValue="plate"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              >
                <option value="plate">plate</option>
                <option value="portion">portion</option>
                <option value="piece">piece</option>
                <option value="bucket">bucket</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Wastage %
              </label>
              <input
                name="wastage_percent"
                type="number"
                min="0"
                step="0.01"
                defaultValue="0"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Gas Cost
              </label>
              <input
                name="gas_cost"
                type="number"
                min="0"
                step="0.01"
                defaultValue="0"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Packaging Cost
              </label>
              <input
                name="packaging_cost"
                type="number"
                min="0"
                step="0.01"
                defaultValue="0"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Other Cost
              </label>
              <input
                name="other_cost"
                type="number"
                min="0"
                step="0.01"
                defaultValue="0"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-bold text-gray-700">Notes</label>
              <textarea
                name="notes"
                rows={3}
                placeholder="Example: 1 bag gives 24 buckets, 1 bucket gives 8 plates."
                className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-orange-500 px-6 py-4 text-sm font-extrabold text-white hover:bg-orange-600"
          >
            Save Batch Recipe
          </button>
        </form>

        <form
          action={addBatchRecipeIngredient}
          className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
        >
          <div className="mb-6">
            <h3 className="text-xl font-extrabold text-gray-950">
              Add Batch Ingredients
            </h3>
            <p className="mt-1 text-sm font-medium text-gray-500">
              Add potatoes, rice, cooking oil, cabbage and other batch inputs.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-sm font-bold text-gray-700">
                Batch Recipe
              </label>
              <select
                name="batch_recipe_id"
                required
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              >
                <option value="">Select batch recipe</option>
                {batchRecipes.map((recipe) => (
                  <option key={recipe.id} value={recipe.id}>
                    {recipe.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Ingredient
              </label>
              <select
                name="ingredient_id"
                required
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              >
                <option value="">Select ingredient</option>
                {ingredients.map((ingredient) => (
                  <option key={ingredient.id} value={ingredient.id}>
                    {ingredient.name} - MWK{" "}
                    {Number(ingredient.cost_per_unit ?? 0).toLocaleString()} /{" "}
                    {ingredient.unit}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Quantity Used
                </label>
                <input
                  name="quantity"
                  type="number"
                  min="0"
                  step="0.001"
                  required
                  placeholder="Example: 50"
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">Unit</label>
                <select
                  name="unit"
                  required
                  defaultValue="kg"
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                >
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="litre">litre</option>
                  <option value="ml">ml</option>
                  <option value="piece">piece</option>
                  <option value="portion">portion</option>
                  <option value="crate">crate</option>
                  <option value="packet">packet</option>
                  <option value="cup">cup</option>
                  <option value="spoon">spoon</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">Notes</label>
              <textarea
                name="notes"
                rows={3}
                placeholder="Example: 5 litres oil used for 1 full bag of potatoes."
                className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-orange-100 bg-orange-50 p-5">
            <p className="text-sm font-bold leading-6 text-gray-700">
              Unit rule: the unit here must match the ingredient unit. If Rice
              is costed per kg, use kg here. If Cooking Oil is costed per litre,
              use litre here.
            </p>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-orange-500 px-6 py-4 text-sm font-extrabold text-white hover:bg-orange-600"
          >
            Add Ingredient to Batch
          </button>
        </form>
      </section>

      <section className="space-y-5">
        {batchRecipeCosts.map((recipe) => {
          const rows = ingredientRowsByRecipe.get(recipe.batch_recipe_id) ?? [];

          return (
            <article
              key={recipe.batch_recipe_id}
              className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-orange-500">
                    {recipe.menu_item_name}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-gray-950">
                    {recipe.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-gray-500">
                    Batch: {Number(recipe.batch_quantity).toLocaleString()}{" "}
                    {recipe.batch_unit} - Expected Yield:{" "}
                    {Number(recipe.expected_yield_quantity).toLocaleString()}{" "}
                    {recipe.yield_unit}
                  </p>

                  {recipe.intermediate_yield_quantity &&
                    recipe.portions_per_intermediate && (
                      <p className="mt-1 text-sm font-semibold text-gray-500">
                        {Number(
                          recipe.intermediate_yield_quantity
                        ).toLocaleString()}{" "}
                        {recipe.intermediate_yield_unit ?? "units"} x{" "}
                        {Number(
                          recipe.portions_per_intermediate
                        ).toLocaleString()}{" "}
                        portions each
                      </p>
                    )}
                </div>

                <form action={deactivateBatchRecipe}>
                  <input
                    type="hidden"
                    name="batch_recipe_id"
                    value={recipe.batch_recipe_id}
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs font-extrabold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 size={15} />
                    Deactivate
                  </button>
                </form>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
                <div className="rounded-2xl bg-orange-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Ingredient Cost
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-gray-950">
                    MWK{" "}
                    {Math.round(
                      Number(recipe.ingredient_cost ?? 0)
                    ).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-orange-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Total Batch Cost
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-gray-950">
                    MWK{" "}
                    {Math.round(
                      Number(recipe.total_batch_cost ?? 0)
                    ).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-blue-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Cost Per Plate
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-blue-700">
                    MWK{" "}
                    {Math.round(
                      Number(recipe.cost_per_portion ?? 0)
                    ).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-green-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Expected Revenue
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-green-700">
                    MWK{" "}
                    {Math.round(
                      Number(recipe.expected_revenue ?? 0)
                    ).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-green-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Expected Profit
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-green-700">
                    MWK{" "}
                    {Math.round(
                      Number(recipe.expected_profit ?? 0)
                    ).toLocaleString()}
                  </p>
                  <p className="mt-1 text-xs font-bold text-green-600">
                    {Number(recipe.profit_margin_percent ?? 0).toFixed(2)}%
                    margin
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-3xl border border-orange-100">
                <table className="w-full text-left text-sm">
                  <thead className="bg-orange-50 text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-4">Ingredient</th>
                      <th className="px-5 py-4">Quantity</th>
                      <th className="px-5 py-4">Cost / Unit</th>
                      <th className="px-5 py-4">Estimated Cost</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-orange-100">
                    {rows.map((row) => (
                      <tr key={row.id}>
                        <td className="px-5 py-4 font-extrabold text-gray-900">
                          {row.ingredient_name}
                        </td>
                        <td className="px-5 py-4 font-semibold text-gray-600">
                          {Number(row.quantity).toLocaleString()} {row.unit}
                        </td>
                        <td className="px-5 py-4 font-semibold text-gray-600">
                          MWK{" "}
                          {Number(row.cost_per_unit ?? 0).toLocaleString()} /{" "}
                          {row.ingredient_unit}
                        </td>
                        <td className="px-5 py-4 font-extrabold text-gray-900">
                          MWK{" "}
                          {Math.round(
                            Number(row.quantity ?? 0) *
                              Number(row.cost_per_unit ?? 0)
                          ).toLocaleString()}
                        </td>
                      </tr>
                    ))}

                    {rows.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-5 py-8 text-center text-sm font-bold text-gray-400"
                        >
                          No ingredients added to this batch yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          );
        })}

        {batchRecipeCosts.length === 0 && (
          <div className="rounded-[32px] border border-orange-100 bg-white p-10 text-center shadow-sm">
            <h3 className="text-xl font-extrabold text-gray-950">
              No batch recipes yet
            </h3>
            <p className="mt-2 text-sm font-medium text-gray-500">
              Create your first chips or rice batch recipe to calculate true
              cost per plate.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
