"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { addCostingComponent } from "@/app/dashboard/menu/actions";

type TemplateOption = {
  template_id: string;
  name: string;
  menu_item_name: string;
};

type IngredientOption = {
  id: string;
  name: string;
  unit: string;
  cost_per_unit: number;
};

type CostingComponentFormProps = {
  templates: TemplateOption[];
  ingredients: IngredientOption[];
};

export function CostingComponentForm({
  templates,
  ingredients,
}: CostingComponentFormProps) {
  const [costMethod, setCostMethod] = useState("direct");
  const [linkedIngredientId, setLinkedIngredientId] = useState("");
  const [componentName, setComponentName] = useState("");
  const [unit, setUnit] = useState("");
  const [costPerUnit, setCostPerUnit] = useState("");
  const [quantity, setQuantity] = useState("");
  const [directAmount, setDirectAmount] = useState("");

  const selectedIngredient = useMemo(() => {
    return ingredients.find((ingredient) => ingredient.id === linkedIngredientId);
  }, [ingredients, linkedIngredientId]);

  const estimatedLineCost = useMemo(() => {
    if (costMethod === "direct") {
      return Number(directAmount || 0);
    }

    return Number(quantity || 0) * Number(costPerUnit || 0);
  }, [costMethod, directAmount, quantity, costPerUnit]);

  function handleIngredientChange(value: string) {
    setLinkedIngredientId(value);

    const ingredient = ingredients.find((item) => item.id === value);

    if (ingredient) {
      setCostMethod("quantity_unit");
      setComponentName(ingredient.name);
      setUnit(ingredient.unit);
      setCostPerUnit(String(ingredient.cost_per_unit ?? 0));
    }
  }

  return (
    <form
      action={addCostingComponent}
      className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-gray-950">
            Add Cost Component
          </h3>
          <p className="mt-1 text-sm font-medium leading-6 text-gray-500">
            Add any cost: potatoes, oil, gas, cabbage, spices, packaging or
            transport.
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
          <Plus size={22} />
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className="text-sm font-bold text-gray-700">
            Costing Template
          </label>
          <select
            name="template_id"
            required
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          >
            <option value="">Select template</option>
            {templates.map((template) => (
              <option key={template.template_id} value={template.template_id}>
                {template.menu_item_name} - {template.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700">
            Use Saved Ingredient Optional
          </label>
          <select
            name="linked_ingredient_id"
            value={linkedIngredientId}
            onChange={(event) => handleIngredientChange(event.target.value)}
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          >
            <option value="">No saved ingredient</option>
            {ingredients.map((ingredient) => (
              <option key={ingredient.id} value={ingredient.id}>
                {ingredient.name} - MWK{" "}
                {Number(ingredient.cost_per_unit ?? 0).toLocaleString()} /{" "}
                {ingredient.unit}
              </option>
            ))}
          </select>

          {selectedIngredient && (
            <p className="mt-1 text-xs font-semibold text-gray-400">
              Ingredient cost copied automatically. You can still edit it for
              this template.
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700">
            Component Name
          </label>
          <input
            name="component_name"
            required
            value={componentName}
            onChange={(event) => setComponentName(event.target.value)}
            placeholder="Example: Irish Potatoes, Gas, Cabbage"
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700">
            Cost Method
          </label>
          <select
            name="cost_method"
            value={costMethod}
            onChange={(event) => setCostMethod(event.target.value)}
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          >
            <option value="direct">Direct Amount</option>
            <option value="quantity_unit">Quantity x Unit Cost</option>
          </select>
        </div>

        {costMethod === "direct" ? (
          <div>
            <label className="text-sm font-bold text-gray-700">
              Direct Amount
            </label>
            <input
              name="direct_amount"
              type="number"
              min="0"
              step="0.01"
              required
              value={directAmount}
              onChange={(event) => setDirectAmount(event.target.value)}
              placeholder="Example: 15000"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label className="text-sm font-bold text-gray-700">
                Quantity
              </label>
              <input
                name="quantity"
                type="number"
                min="0"
                step="0.001"
                required
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                placeholder="Example: 50"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">Unit</label>
              <input
                name="unit"
                required
                value={unit}
                onChange={(event) => setUnit(event.target.value)}
                placeholder="kg, litre, piece"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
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
                value={costPerUnit}
                onChange={(event) => setCostPerUnit(event.target.value)}
                placeholder="Example: 4000"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>
          </div>
        )}

        <div className="rounded-3xl border border-orange-100 bg-orange-50 p-5">
          <p className="text-sm font-bold text-gray-500">Estimated Line Cost</p>
          <p className="mt-1 text-2xl font-extrabold text-orange-700">
            MWK {Math.round(estimatedLineCost).toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50 px-4 py-4">
          <input
            id="include_in_stock_tracking"
            name="include_in_stock_tracking"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-green-500"
          />
          <label
            htmlFor="include_in_stock_tracking"
            className="text-sm font-extrabold text-gray-700"
          >
            Include in future stock tracking
          </label>
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700">Notes</label>
          <textarea
            name="notes"
            rows={3}
            placeholder="Example: 5 litres oil for one 50kg potato batch."
            className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-2xl bg-orange-500 px-6 py-4 text-sm font-extrabold text-white hover:bg-orange-600"
      >
        Add Cost Component
      </button>
    </form>
  );
}
