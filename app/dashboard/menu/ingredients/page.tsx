import Link from "next/link";
import { ArrowLeft, Package, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { getIngredients } from "@/services/menu-service";
import { createIngredient, deactivateIngredient } from "../actions";

export const dynamic = "force-dynamic";

export default async function IngredientsPage() {
  const ingredients = await getIngredients();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Food Inputs"
        title="Ingredients"
        description="Manage rice, chicken, goat meat, flour, vegetables, drinks and other stock inputs."
        icon={<Package size={28} />}
        action={
          <button className="flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600">
            <Plus size={17} />
            Add Ingredient
          </button>
        }
      />

      <div>
        <Link
          href="/dashboard/menu"
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-orange-600 shadow-sm hover:bg-orange-50"
        >
          <ArrowLeft size={16} />
          Back to Menu
        </Link>
      </div>
      <section className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
  <div className="mb-6">
    <h3 className="text-2xl font-extrabold text-gray-950">
      Add Ingredient
    </h3>
    <p className="mt-1 text-sm font-medium text-gray-500">
      Add ingredients used for menu costing and recipe portions.
    </p>
  </div>

  <form action={createIngredient} className="grid grid-cols-1 gap-5 md:grid-cols-4">
    <div className="md:col-span-2">
      <label className="text-sm font-bold text-gray-700">
        Ingredient Name
      </label>
      <input
        name="name"
        required
        placeholder="Example: Rice"
        className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
      />
    </div>

    <div>
      <label className="text-sm font-bold text-gray-700">
        Unit
      </label>
      <select
        name="unit"
        required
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

    <div>
      <label className="text-sm font-bold text-gray-700">
        Cost Per Unit
      </label>
      <input
        name="cost_per_unit"
        type="number"
        min="0"
        step="0.01"
        required
        placeholder="0"
        className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
      />
    </div>

    <div className="md:col-span-4 flex justify-end">
      <button
        type="submit"
        className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600"
      >
        Save Ingredient
      </button>
    </div>
  </form>
</section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Total Ingredients</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            {ingredients.length}
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Purpose</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            Costing
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Usage</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            Recipes
          </h3>
        </div>
      </section>

      <section className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-gray-950">
            Ingredient List
          </h3>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Cost per unit is used to calculate plate cost and expected profit.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50 text-xs font-extrabold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Ingredient</th>
                <th className="px-6 py-4">Unit</th>
                <th className="px-6 py-4">Cost Per Unit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 bg-white">
              {ingredients.map((ingredient) => (
                <tr key={ingredient.id}>
                  <td className="px-6 py-5 font-extrabold text-gray-950">
                    {ingredient.name}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    {ingredient.unit}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    MWK {Number(ingredient.cost_per_unit ?? 0).toLocaleString()}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-extrabold text-green-600">
                      {ingredient.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/dashboard/menu/ingredients/${ingredient.id}/edit`}
                        className="rounded-2xl bg-gray-50 px-4 py-2 text-xs font-extrabold text-gray-700 transition hover:bg-gray-100"
                      >
                        Edit
                      </Link>

                      <form action={deactivateIngredient}>
                        <input
                          type="hidden"
                          name="ingredient_id"
                          value={ingredient.id}
                        />

                        <button
                          type="submit"
                          className="rounded-2xl bg-red-50 px-4 py-2 text-xs font-extrabold text-red-600 transition hover:bg-red-100"
                        >
                          Deactivate
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}

              {ingredients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm font-bold text-gray-500"
                  >
                    No ingredients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
