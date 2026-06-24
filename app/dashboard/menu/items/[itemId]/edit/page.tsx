import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Save, Utensils } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { CloudinaryImageUpload } from "@/components/menu/cloudinary-image-upload";
import {
  getMenuCategories,
  getMenuItemForEdit,
} from "@/services/menu-service";
import { updateMenuItem } from "@/app/dashboard/menu/actions";

type EditMenuItemPageProps = {
  params: Promise<{
    itemId: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function EditMenuItemPage({
  params,
}: EditMenuItemPageProps) {
  const { itemId } = await params;

  const [item, categories] = await Promise.all([
    getMenuItemForEdit(itemId),
    getMenuCategories(),
  ]);

  if (!item) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Menu Management"
        title={`Edit ${item.name}`}
        description="Update this menu item's image, price, category, availability and display details."
        icon={<Utensils size={28} />}
        action={
          <Link
            href="/dashboard/menu/items"
            className="flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-5 py-3 text-sm font-extrabold text-gray-700 hover:bg-orange-50"
          >
            <ArrowLeft size={17} />
            Back to Items
          </Link>
        }
      />

      <form
        action={updateMenuItem}
        className="rounded-[32px] border border-orange-100 bg-white p-6 shadow-sm"
      >
        <input type="hidden" name="menu_item_id" value={item.id} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_420px]">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Menu Item Name
                </label>
                <input
                  name="name"
                  required
                  defaultValue={item.name}
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Selling Price
                </label>
                <input
                  name="selling_price"
                  type="number"
                  min="0"
                  required
                  defaultValue={item.selling_price}
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Category
                </label>
                <select
                  name="category_id"
                  defaultValue={item.category_id ?? ""}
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
                  Item Type
                </label>
                <select
                  name="item_type"
                  defaultValue={item.item_type ?? "main_meal"}
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                >
                  <option value="main_meal">Main Meal</option>
                  <option value="drink">Drink</option>
                  <option value="extra">Extra</option>
                  <option value="side">Side</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Prep Time Minutes
                </label>
                <input
                  name="prep_time_minutes"
                  type="number"
                  min="1"
                  defaultValue={item.prep_time_minutes ?? 15}
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Tag
                </label>
                <input
                  name="tag"
                  defaultValue={item.tag ?? ""}
                  placeholder="Example: Popular, Spicy, New"
                  className="mt-2 h-[52px] w-full rounded-2xl border border-gray-200 px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold text-gray-700">
                  Description
                </label>
                <textarea
                  name="description"
                  defaultValue={item.description ?? ""}
                  rows={4}
                  className="mt-2 w-full rounded-2xl border border-gray-200 px-4 py-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50 px-4 py-4">
                <input
                  id="is_popular"
                  name="is_popular"
                  type="checkbox"
                  defaultChecked={item.is_popular}
                  className="h-4 w-4 rounded border-gray-300 text-orange-500"
                />
                <label
                  htmlFor="is_popular"
                  className="text-sm font-extrabold text-gray-700"
                >
                  Mark as popular
                </label>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50 px-4 py-4">
                <input
                  id="is_available"
                  name="is_available"
                  type="checkbox"
                  defaultChecked={item.is_available}
                  className="h-4 w-4 rounded border-gray-300 text-green-500"
                />
                <label
                  htmlFor="is_available"
                  className="text-sm font-extrabold text-gray-700"
                >
                  Available for sale
                </label>
              </div>
            </div>
          </div>

          <div>
            <CloudinaryImageUpload
              initialImageUrl={item.image_url}
              label="Menu Item Image"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-orange-100 pt-6 md:flex-row md:justify-end">
          <Link
            href="/dashboard/menu/items"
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
