import Link from "next/link";
import { ArrowLeft, ChefHat, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { getRecipesPageData } from "@/services/menu-service";

export const dynamic = "force-dynamic";

export default async function RecipesPage() {
  const { menuItems, ingredients, recipeRows } = await getRecipesPageData();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Portion Standards"
        title="Recipes & Portions"
        description="Define how much ingredient each plate should use so food cost can be controlled."
        icon={<ChefHat size={28} />}
        action={
          <button className="flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600">
            <Plus size={17} />
            Add Recipe Line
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

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Menu Items</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            {menuItems.length}
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Ingredients</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            {ingredients.length}
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Recipe Lines</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            {recipeRows.length}
          </h3>
        </div>
      </section>

      <section className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-gray-950">
            Recipe Portion List
          </h3>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Each row shows the standard quantity used by a menu item.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50 text-xs font-extrabold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Menu Item</th>
                <th className="px-6 py-4">Ingredient</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Unit</th>
                <th className="px-6 py-4">Wastage</th>
                <th className="px-6 py-4">Notes</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 bg-white">
              {recipeRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-6 py-5 font-extrabold text-gray-950">
                    {row.menuItemName}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    {row.ingredientName}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    {Number(row.quantity)}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    {row.unit}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600">
                      {Number(row.wastagePercent ?? 0)}%
                    </span>
                  </td>

                  <td className="px-6 py-5 font-medium text-gray-500">
                    {row.notes ?? "-"}
                  </td>
                </tr>
              ))}

              {recipeRows.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm font-bold text-gray-500"
                  >
                    No recipe portions found. Add recipe lines to control portions.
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