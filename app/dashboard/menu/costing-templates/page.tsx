import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  CircleDollarSign,
  Package,
  Percent,
  Scale,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { CostingTemplateForm } from "@/components/menu/costing-template-form";
import { CostingComponentForm } from "@/components/menu/costing-component-form";
import { getCostingTemplatesPageData } from "@/services/menu-service";
import {
  deactivateCostingTemplate,
  deleteCostingComponent,
} from "@/app/dashboard/menu/actions";

export const dynamic = "force-dynamic";

export default async function CostingTemplatesPage() {
  const { menuItems, summaries, components, ingredients } =
    await getCostingTemplatesPageData();

  const componentsByTemplate = new Map<string, typeof components>();

  for (const component of components) {
    const existing = componentsByTemplate.get(component.template_id) ?? [];
    existing.push(component);
    componentsByTemplate.set(component.template_id, existing);
  }

  const totalExpectedProfit = summaries.reduce((total, template) => {
    return total + Number(template.expected_profit ?? 0);
  }, 0);

  const averageMargin =
    summaries.length > 0
      ? summaries.reduce((total, template) => {
          return total + Number(template.profit_margin_percent ?? 0);
        }, 0) / summaries.length
      : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Universal Costing"
        title="Costing Templates"
        description="Create reusable flexible costing formulas for chips, rice, nsima, chicken, drinks and any restaurant product."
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

      <section className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-500">Templates</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                {summaries.length}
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
              <p className="text-sm font-bold text-gray-500">Components</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                {components.length}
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
              <p className="text-sm font-bold text-gray-500">Expected Profit</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                MWK {Math.round(totalExpectedProfit).toLocaleString()}
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600">
              <CircleDollarSign size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-500">Avg. Margin</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                {averageMargin.toFixed(1)}%
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Percent size={22} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <CostingTemplateForm menuItems={menuItems} />

        <CostingComponentForm
          templates={summaries.map((summary) => ({
            template_id: summary.template_id,
            name: summary.name,
            menu_item_name: summary.menu_item_name,
          }))}
          ingredients={ingredients}
        />
      </section>

      <section className="space-y-5">
        {summaries.map((summary) => {
          const rows = componentsByTemplate.get(summary.template_id) ?? [];

          return (
            <article
              key={summary.template_id}
              className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-orange-500">
                    {summary.menu_item_name}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-gray-950">
                    {summary.name}
                  </h3>

                  {summary.description && (
                    <p className="mt-2 max-w-3xl text-sm font-medium leading-6 text-gray-500">
                      {summary.description}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600">
                      {summary.yield_method === "intermediate"
                        ? "Intermediate yield"
                        : "Direct yield"}
                    </span>

                    <span className="rounded-full bg-gray-50 px-3 py-1 text-xs font-extrabold text-gray-600">
                      {Number(summary.expected_portions).toLocaleString()}{" "}
                      {summary.portion_unit}
                    </span>

                    {summary.yield_method === "intermediate" && (
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-600">
                        {Number(
                          summary.intermediate_quantity ?? 0
                        ).toLocaleString()}{" "}
                        {summary.intermediate_unit} x{" "}
                        {Number(
                          summary.portions_per_intermediate ?? 0
                        ).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <form action={deactivateCostingTemplate}>
                  <input
                    type="hidden"
                    name="template_id"
                    value={summary.template_id}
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

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">
                <div className="rounded-2xl bg-orange-50 p-4">
                  <p className="text-xs font-bold text-gray-500">Base Cost</p>
                  <p className="mt-1 text-lg font-extrabold text-gray-950">
                    MWK {Math.round(summary.base_cost).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-orange-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Wastage Cost
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-gray-950">
                    MWK {Math.round(summary.wastage_cost).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-orange-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Total Batch Cost
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-gray-950">
                    MWK {Math.round(summary.total_batch_cost).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-blue-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Cost / Portion
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-blue-700">
                    MWK {Math.round(summary.cost_per_portion).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-green-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Expected Revenue
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-green-700">
                    MWK {Math.round(summary.expected_revenue).toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-green-50 p-4">
                  <p className="text-xs font-bold text-gray-500">
                    Expected Profit
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-green-700">
                    MWK {Math.round(summary.expected_profit).toLocaleString()}
                  </p>
                  <p className="mt-1 text-xs font-bold text-green-600">
                    {Number(summary.profit_margin_percent ?? 0).toFixed(2)}%
                    margin
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-3xl border border-orange-100">
                <table className="w-full text-left text-sm">
                  <thead className="bg-orange-50 text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-4">Component</th>
                      <th className="px-5 py-4">Method</th>
                      <th className="px-5 py-4">Calculation</th>
                      <th className="px-5 py-4">Cost</th>
                      <th className="px-5 py-4 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-orange-100">
                    {rows.map((row) => {
                      const cost =
                        row.cost_method === "direct"
                          ? Number(row.direct_amount ?? 0)
                          : Number(row.quantity ?? 0) *
                            Number(row.cost_per_unit ?? 0);

                      return (
                        <tr key={row.id}>
                          <td className="px-5 py-4">
                            <p className="font-extrabold text-gray-900">
                              {row.component_name}
                            </p>
                            {row.notes && (
                              <p className="mt-1 text-xs font-semibold text-gray-400">
                                {row.notes}
                              </p>
                            )}
                          </td>

                          <td className="px-5 py-4 font-semibold text-gray-600">
                            {row.cost_method === "direct"
                              ? "Direct amount"
                              : "Quantity x unit"}
                          </td>

                          <td className="px-5 py-4 font-semibold text-gray-600">
                            {row.cost_method === "direct"
                              ? "Fixed cost"
                              : `${Number(row.quantity ?? 0).toLocaleString()} ${
                                  row.unit ?? ""
                                } x MWK ${Number(
                                  row.cost_per_unit ?? 0
                                ).toLocaleString()}`}
                          </td>

                          <td className="px-5 py-4 font-extrabold text-gray-900">
                            MWK {Math.round(cost).toLocaleString()}
                          </td>

                          <td className="px-5 py-4">
                            <form
                              action={deleteCostingComponent}
                              className="flex justify-end"
                            >
                              <input
                                type="hidden"
                                name="component_id"
                                value={row.id}
                              />
                              <button
                                type="submit"
                                className="rounded-2xl bg-red-50 px-4 py-2 text-xs font-extrabold text-red-600 hover:bg-red-100"
                              >
                                Remove
                              </button>
                            </form>
                          </td>
                        </tr>
                      );
                    })}

                    {rows.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-8 text-center text-sm font-bold text-gray-400"
                        >
                          No cost components added yet. Add potatoes, oil, gas,
                          cabbage or any cost above.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          );
        })}

        {summaries.length === 0 && (
          <div className="rounded-[32px] border border-orange-100 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <Calculator size={30} />
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-gray-950">
              No costing templates yet
            </h3>

            <p className="mt-2 text-sm font-medium text-gray-500">
              Create your first template, then add cost components to calculate
              cost per plate automatically.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
