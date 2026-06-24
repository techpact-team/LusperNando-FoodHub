import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Package, Save } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { updateIngredient } from "@/app/dashboard/menu/actions";
import { getIngredientForEdit } from "@/services/menu-service";

type EditIngredientPageProps = {
  params: Promise<{
    ingredientId: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function EditIngredientPage({
  params,
}: EditIngredientPageProps) {
  const { ingredientId } = await params;

  const ingredient = await getIngredientForEdit(ingredientId);

  if (!ingredient) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Ingredient Control"
        title={`Edit ${ingredient.name}`}
        description="Update ingredient unit and cost per unit. This affects recipe costing and expected profit."
        icon={<Package size={28} />}
        action={
          <Link
            href="/dashboard/menu/ingredients"
            className="flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-5 py-3 text-sm font-extrabold text-gray-700 hover:bg-orange-50"
          >
            <ArrowLeft size={17} />
            Back to Ingredients
          </Link>
        }
      />

      <form
        action={updateIngredient}
        className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
      >
        <input type="hidden" name="ingredient_id" value={ingredient.id} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label className="text-sm font-bold text-gray-700">
              Ingredient Name
            </label>
            <input
              name="name"
              required
              defaultValue={ingredient.name}
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">Unit</label>
            <select
              name="unit"
              required
              defaultValue={ingredient.unit}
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
              defaultValue={ingredient.cost_per_unit}
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-orange-100 bg-orange-50 p-5">
          <h3 className="text-sm font-extrabold text-gray-900">
            Important costing note
          </h3>
          <p className="mt-2 text-sm font-semibold leading-6 text-gray-600">
            The recipe quantity must use the same unit as the ingredient. For
            example, if Rice is measured in kg, the recipe should use 0.25 kg
            instead of 250 g until unit conversion is added.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-orange-100 pt-6 md:flex-row md:justify-end">
          <Link
            href="/dashboard/menu/ingredients"
            className="rounded-2xl border border-gray-200 px-6 py-3 text-center text-sm font-extrabold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white hover:bg-orange-600"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
