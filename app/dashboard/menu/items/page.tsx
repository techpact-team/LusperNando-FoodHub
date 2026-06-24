import Link from "next/link";
import { ArrowLeft, Plus, Utensils } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  getMenuCategories,
  getMenuItemsWithCosts,
} from "@/services/menu-service";
import {
  createMenuItem,
  toggleMenuItemAvailability,
  deactivateMenuItem,
} from "../actions";
import { CloudinaryImageUpload } from "@/components/menu/cloudinary-image-upload";

export const dynamic = "force-dynamic";

export default async function MenuItemsPage() {
  const [categories, menuItems] = await Promise.all([
    getMenuCategories(),
    getMenuItemsWithCosts(),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Food Menu"
        title="Menu Items"
        description="Manage restaurant menu items, their selling price and expected profit."   
        icon={<Utensils size={28} />} 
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
            Add Menu Item
          </h3>
        </div>

        <form action={createMenuItem} className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-gray-700">
              Menu Item Name
            </label>
            <input
              name="name"
              required
              placeholder="Example: Jollof Rice"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Category
            </label>
            <select
              name="category_id"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            >
              <option value="">Uncategorized</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Selling Price
            </label>
            <input
              name="selling_price"
              type="number"
              min="0"
              step="0.01"
              required
              placeholder="0"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Item Type
            </label>
            <select
              name="item_type"
              defaultValue="main_meal"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            >
              <option value="main_meal">Main Meal</option>
              <option value="drink">Drink</option>
              <option value="extra">Extra</option>
              <option value="snack">Snack</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-bold text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Describe this menu item"
              className="mt-2 min-h-[120px] w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

        <div className="md:col-span-2">
           <CloudinaryImageUpload />
        </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Prep Time Minutes
            </label>
            <input
              name="prep_time_minutes"
              type="number"
              min="1"
              defaultValue="15"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Tag
            </label>
            <input
              name="tag"
              placeholder="Example: Veg, Spicy, New"
              className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50 px-4 py-3">
            <input
              id="is_popular"
              name="is_popular"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-orange-500"
            />
            <label
              htmlFor="is_popular"
              className="text-sm font-extrabold text-gray-700"
            >
              Mark as popular
            </label>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600"
            >
              Save Menu Item
            </button>
          </div>
        </form>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Total Items</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            {menuItems.length}
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Categories</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            {categories.length}
          </h3>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold text-gray-500">Status</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-950">
            Active
          </h3>
        </div>
      </section>

      <section className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-gray-950">
            Menu Item List
          </h3>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Selling price, estimated food cost and expected profit per item.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50 text-xs font-extrabold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4">Selling Price</th>
                <th className="px-6 py-4">Food Cost</th>
                <th className="px-6 py-4">Expected Profit</th>
                <th className="px-6 py-4">Margin</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 bg-white">
              {menuItems.map((item) => (
                <tr key={item.menu_item_id}>
                  <td className="px-6 py-5 font-extrabold text-gray-950">
                    {item.name}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    MWK {Number(item.selling_price ?? 0).toLocaleString()}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    MWK{" "}
                    {Math.round(
                      Number(item.estimated_food_cost ?? 0)
                    ).toLocaleString()}
                  </td>

                  <td className="px-6 py-5 font-bold text-green-600">
                    MWK{" "}
                    {Math.round(
                      Number(item.estimated_profit ?? 0)
                    ).toLocaleString()}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600">
                      {Number(item.profit_margin_percent ?? 0)}%
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/dashboard/menu/items/${item.menu_item_id}/edit`}
                        className="rounded-2xl bg-gray-50 px-4 py-2 text-xs font-extrabold text-gray-700 transition hover:bg-gray-100"
                      >
                        Edit
                      </Link>

                      <form action={toggleMenuItemAvailability}>
                        <input type="hidden" name="menu_item_id" value={item.menu_item_id} />
                        <input
                          type="hidden"
                          name="current_status"
                          value={String(item.is_available)}
                        />

                        <button
                          type="submit"
                          className={`rounded-2xl px-4 py-2 text-xs font-extrabold transition ${
                            item.is_available
                              ? "bg-orange-50 text-orange-600 hover:bg-orange-100"
                              : "bg-green-50 text-green-600 hover:bg-green-100"
                          }`}
                        >
                          {item.is_available ? "Mark Unavailable" : "Mark Available"}
                        </button>
                      </form>

                      <form action={deactivateMenuItem}>
                        <input type="hidden" name="menu_item_id" value={item.menu_item_id} />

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

              {menuItems.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm font-bold text-gray-500"
                  >
                    No menu items found.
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
