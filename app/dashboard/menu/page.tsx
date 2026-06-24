import Link from "next/link";
import {
  ChefHat,
  CircleDollarSign,
  Clock,
  Flame,
  Grid3X3,
  Package,
  Plus,
  Search,
  Star,
  Utensils,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  getIngredients,
  getMenuCategories,
  getMenuItemsWithCosts,
  getMenuOverviewItems,
} from "@/services/menu-service";

type MenuPageProps = {
  searchParams?: Promise<{
    category?: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const selectedCategory = params?.category ?? "all";

  const [categories, ingredients, menuItemsWithCosts, overviewItems] =
    await Promise.all([
      getMenuCategories(),
      getIngredients(),
      getMenuItemsWithCosts(),
      getMenuOverviewItems(selectedCategory),
    ]);

  const availableCount = overviewItems.filter((item) => item.is_available).length;
  const popularCount = overviewItems.filter((item) => item.is_popular).length;

  const totalEstimatedProfit = menuItemsWithCosts.reduce((total, item) => {
    return total + Number(item.estimated_profit ?? 0);
  }, 0);

  const costMap = new Map(
    menuItemsWithCosts.map((item) => [item.menu_item_id, item])
  );

  const menuCardBackground = {
    backgroundImage:
      "linear-gradient(180deg, rgba(255,255,255,0.38), rgba(255,247,237,0.58)), url('/card.jpg')",
  };

  const menuStats = [
    {
      label: "Total Items",
      value: String(overviewItems.length),
      icon: Utensils,
    },
    {
      label: "Available",
      value: String(availableCount),
      icon: Package,
    },
    {
      label: "Popular Items",
      value: String(popularCount),
      icon: Flame,
    },
    {
      label: "Est. Profit",
      value: `MWK ${Math.round(totalEstimatedProfit).toLocaleString()}`,
      icon: CircleDollarSign,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Food Control"
        title="Menu Management"
        description="Manage your restaurant menu items, categories, images, prices and portion costing."
        icon={<Utensils size={28} />}
        action={
          <Link
            href="/dashboard/menu/items"
            className="flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600"
          >
            <Plus size={17} />
            Add Item
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {menuStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-500">
                    {item.label}
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                    {item.value}
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="rounded-[32px] border border-orange-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative w-full xl:w-[420px]">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search menu items..."
              className="h-[52px] w-full rounded-2xl border border-gray-200 bg-white pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/menu?category=all"
              className={`rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                selectedCategory === "all"
                  ? "bg-orange-500 text-white"
                  : "bg-orange-50 text-gray-700 hover:bg-orange-100"
              }`}
            >
              All
            </Link>

            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/dashboard/menu?category=${category.id}`}
                className={`rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                  selectedCategory === category.id
                    ? "bg-orange-500 text-white"
                    : "bg-orange-50 text-gray-700 hover:bg-orange-100"
                }`}
              >
                {category.name}
              </Link>
            ))}

            <Link
              href="/dashboard/menu/items"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-2xl bg-orange-500 text-white"
            >
              <Grid3X3 size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {overviewItems.map((item) => {
          const cost = costMap.get(item.id);
          const foodCost = Number(cost?.estimated_food_cost ?? 0);
          const estimatedProfit = Number(cost?.estimated_profit ?? 0);

          return (
            <article
              key={item.id}
              style={menuCardBackground}
              className="overflow-hidden rounded-[28px] border border-orange-100 bg-white bg-cover bg-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-72 bg-white/10 p-3 sm:h-80">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-full w-full rounded-2xl object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/60 text-orange-300">
                    <Utensils size={52} />
                  </div>
                )}

                <div className="absolute right-4 top-4 flex flex-col gap-2">
                  {item.is_popular && (
                    <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-extrabold text-white shadow">
                      Popular
                    </span>
                  )}

                  {item.tag && (
                    <span className="rounded-full bg-green-500 px-3 py-1 text-xs font-extrabold text-white shadow">
                      {item.tag}
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-white/75 p-5 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-950">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs font-bold text-gray-400">
                      {Array.isArray(item.menu_categories)
                        ? item.menu_categories[0]?.name
                        : item.menu_categories?.name ?? "Uncategorized"}
                    </p>
                  </div>

                  <p className="text-lg font-extrabold text-orange-600">
                    MWK {Number(item.selling_price ?? 0).toLocaleString()}
                  </p>
                </div>

                <p className="mt-4 line-clamp-2 min-h-[44px] text-sm font-bold leading-6 text-gray-800 italic">
                  {item.description || "No description added yet."}
                </p>

                <div className="mt-5 flex items-center justify-between text-xs font-bold text-gray-500">
                  <span className="flex items-center gap-1">
                    <Star size={14} className="text-orange-500" />
                    {Number(item.rating ?? 0).toFixed(1)}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {item.prep_time_minutes ?? 15}m
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                      item.is_available
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {item.is_available ? "Available" : "Unavailable"}
                  </span>
                </div>
              </div>
            </article>
          );
        })}

        {overviewItems.length === 0 && (
          <div className="col-span-full rounded-[28px] border border-orange-100 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <Utensils size={30} />
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-gray-950">
              No menu items found
            </h3>

            <p className="mt-2 text-sm font-medium text-gray-500">
              Add your first menu item to see it appear here.
            </p>

            <Link
              href="/dashboard/menu/items"
              className="mt-6 inline-flex rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white hover:bg-orange-600"
            >
              Add Menu Item
            </Link>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-4">
        <Link
          href="/dashboard/menu/items"
          className="rounded-[32px] border border-orange-100 ring-2 ring-orange-500 bg-white p-7 shadow-sm hover:bg-orange-50"
        >
          <h3 className="text-xl font-extrabold text-gray-950 py-3 px-4 rounded-lg bg-orange-50 w-fit mx-auto">
            ADD MENU
          </h3>
        </Link>

        <Link
          href="/dashboard/menu/ingredients"
          className="rounded-[32px] border border-orange-100 ring-2 ring-orange-500 bg-white p-7 shadow-lg hover:bg-orange-50"
        >
          <h3 className="flex justify-center text-xl font-extrabold text-gray-950 py-3 px-4 rounded-lg bg-orange-50 w-fit mx-auto"> 
            ADD INGREDIENTS
          </h3>
        </Link>

        <Link
          href="/dashboard/menu/recipes"
          className="rounded-[32px] border border-orange-100 ring-2 ring-orange-500 bg-white p-7 shadow-sm hover:bg-orange-50"
        >
          <h3 className="flex justify-center text-xl font-extrabold text-gray-950 py-3 px-4 rounded-lg bg-orange-50 w-fit mx-auto">
            ADD RECIPES
          </h3>
        </Link>

        <Link
          href="/dashboard/menu/costing-templates"
          className="rounded-[32px] border border-orange-100  ring-2 ring-orange-500 bg-white p-7 shadow-sm hover:bg-orange-50"
        >
          <h3 className="flex justify-center text-xl font-extrabold text-gray-950 py-3 px-4 rounded-lg bg-orange-50 w-fit mx-auto">
            COSTING TEMPLATES
          </h3>
        </Link>
      </section>
    </div>
  );
}
