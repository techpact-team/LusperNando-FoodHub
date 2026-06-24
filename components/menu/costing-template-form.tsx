"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { createCostingTemplate } from "@/app/dashboard/menu/actions";

type MenuItemOption = {
  id: string;
  name: string;
  selling_price: number;
};

type CostingTemplateFormProps = {
  menuItems: MenuItemOption[];
};

export function CostingTemplateForm({ menuItems }: CostingTemplateFormProps) {
  const [yieldMethod, setYieldMethod] = useState("direct");
  const [intermediateQuantity, setIntermediateQuantity] = useState("");
  const [portionsPerIntermediate, setPortionsPerIntermediate] = useState("");
  const [expectedPortions, setExpectedPortions] = useState("");

  const calculatedExpectedPortions = useMemo(() => {
    const intermediate = Number(intermediateQuantity || 0);
    const portions = Number(portionsPerIntermediate || 0);

    if (yieldMethod === "intermediate" && intermediate > 0 && portions > 0) {
      return intermediate * portions;
    }

    return Number(expectedPortions || 0);
  }, [
    yieldMethod,
    intermediateQuantity,
    portionsPerIntermediate,
    expectedPortions,
  ]);

  return (
    <form
      action={createCostingTemplate}
      className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-gray-950">
            Create Costing Template
          </h3>
          <p className="mt-1 text-sm font-medium leading-6 text-gray-500">
            Create a reusable costing formula for chips, rice, nsima, chicken or
            any product.
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
          <Plus size={22} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-bold text-gray-700">Menu Item</label>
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
            Template Name
          </label>
          <input
            name="name"
            required
            placeholder="Example: Chips 50kg Batch"
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-bold text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            rows={3}
            placeholder="Example: 50kg Irish potatoes gives 24 buckets, each bucket gives 8 plates."
            className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700">
            Yield Method
          </label>
          <select
            name="yield_method"
            value={yieldMethod}
            onChange={(event) => setYieldMethod(event.target.value)}
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          >
            <option value="direct">Direct Yield</option>
            <option value="intermediate">Intermediate Yield</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700">
            Portion Unit
          </label>
          <input
            name="portion_unit"
            defaultValue="plate"
            placeholder="plate, cup, piece, bucket"
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        {yieldMethod === "direct" ? (
          <div className="md:col-span-2">
            <label className="text-sm font-bold text-gray-700">
              Expected Portions
            </label>
            <input
              name="expected_portions"
              type="number"
              min="1"
              step="0.001"
              required
              value={expectedPortions}
              onChange={(event) => setExpectedPortions(event.target.value)}
              placeholder="Example: 200 plates"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
            <p className="mt-1 text-xs font-semibold text-gray-400">
              Use this when you already know the total plates/items from one
              batch.
            </p>
          </div>
        ) : (
          <>
            <div>
              <label className="text-sm font-bold text-gray-700">
                Intermediate Quantity
              </label>
              <input
                name="intermediate_quantity"
                type="number"
                min="1"
                step="0.001"
                required
                value={intermediateQuantity}
                onChange={(event) =>
                  setIntermediateQuantity(event.target.value)
                }
                placeholder="Example: 24"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Intermediate Unit
              </label>
              <input
                name="intermediate_unit"
                required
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
                min="1"
                step="0.001"
                required
                value={portionsPerIntermediate}
                onChange={(event) =>
                  setPortionsPerIntermediate(event.target.value)
                }
                placeholder="Example: 8"
                className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-gray-700">
                Expected Portions
              </label>
              <input
                name="expected_portions"
                type="number"
                value={calculatedExpectedPortions || ""}
                readOnly
                className="mt-2 h-[52px] w-full rounded-2xl border border-orange-200 bg-orange-50 px-4 text-sm font-extrabold text-orange-700 outline-none"
              />
              <p className="mt-1 text-xs font-semibold text-gray-400">
                Auto-calculated from intermediate quantity x portions.
              </p>
            </div>
          </>
        )}

        <div>
          <label className="text-sm font-bold text-gray-700">Wastage %</label>
          <input
            name="wastage_percent"
            type="number"
            min="0"
            step="0.01"
            defaultValue="0"
            className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-2xl bg-orange-500 px-6 py-4 text-sm font-extrabold text-white hover:bg-orange-600"
      >
        Save Costing Template
      </button>
    </form>
  );
}
