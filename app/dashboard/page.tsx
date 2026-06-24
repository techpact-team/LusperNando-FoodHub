import Link from "next/link";
import {
  ClipboardList,
  Clock,
  Flame,
  Plus,
  Star,
  Utensils,
} from "lucide-react";
import { getIngredients, getMenuOverviewItems } from "@/services/menu-service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [menuItems, ingredients] = await Promise.all([
    getMenuOverviewItems(),
    getIngredients(),
  ]);

  const availableItems = menuItems.filter((item) => item.is_available);
  const popularItems = menuItems.filter((item) => item.is_popular);
  const quickCheckItems = menuItems.slice(0, 6);

  const menuCardBackground = {
    backgroundImage:
      "linear-gradient(180deg, rgba(255,255,255,0.38), rgba(255,247,237,0.58)), url('/card.jpg')",
  };

  const dashboardStats = [
    {
      label: "Menu Items",
      value: menuItems.length.toLocaleString(),
      description: `${availableItems.length} available now`,
      icon: Utensils,
    },
    {
      label: "Popular Picks",
      value: popularItems.length.toLocaleString(),
      description: "Marked for quick service",
      icon: Flame,
    },
    {
      label: "Ingredients",
      value: ingredients.length.toLocaleString(),
      description: "Costing inputs saved",
      icon: ClipboardList,
    },
  ];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[36px] border border-orange-100 bg-[#170b05] p-8 text-white shadow-[0_28px_80px_rgba(124,45,18,0.24)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(249,115,22,0.34),transparent_28%),radial-gradient(circle_at_82%_10%,rgba(251,191,36,0.26),transparent_24%),linear-gradient(135deg,rgba(127,29,29,0.64),rgba(23,11,5,0.92)_48%,rgba(67,20,7,0.88))]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="pointer-events-none absolute inset-0 burner-heat opacity-50" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_520px]">
          <div>

            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-tight tracking-tight text-white md:text-6xl">
              Quick Checks, Hot From The Burner
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/menu/items"
                className="inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-[0_16px_35px_rgba(249,115,22,0.35)] transition hover:-translate-y-0.5 hover:bg-orange-400"
              >
                <Plus size={17} />
                Add Menu Item
              </Link>

              <Link
                href="/dashboard/menu"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/15"
              >
                View Full Menu
              </Link>
            </div>
          </div>

          <div className="relative mx-auto h-[340px] w-full max-w-[520px]">
            <div className="absolute left-1/2 top-14 h-48 w-48 -translate-x-1/2 rounded-full bg-orange-500/40 blur-3xl burner-pulse" />
            <div className="absolute left-1/2 top-2 h-48 w-28 -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-600 via-yellow-300 to-white burner-flame blur-[1px]" />
            <div className="absolute left-[44%] top-16 h-28 w-16 -translate-x-1/2 rounded-full bg-gradient-to-t from-red-600 via-orange-300 to-yellow-100 burner-flame burner-flame-delay opacity-90 blur-[1px]" />
            <div className="absolute left-[57%] top-20 h-24 w-14 -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-700 via-yellow-300 to-white burner-flame burner-flame-slow opacity-80 blur-[1px]" />

            <div className="absolute bottom-4 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full border-[18px] border-zinc-800 bg-zinc-950 shadow-[0_26px_60px_rgba(0,0,0,0.55),inset_0_0_34px_rgba(251,146,60,0.28)]">
              <div className="absolute inset-7 rounded-full border-[12px] border-zinc-700 bg-zinc-900 shadow-[inset_0_0_28px_rgba(0,0,0,0.75)]" />
              <div className="absolute inset-20 rounded-full bg-orange-500 shadow-[0_0_34px_rgba(249,115,22,0.9)] burner-core" />
              <div className="absolute left-1/2 top-1/2 h-[270px] w-7 -translate-x-1/2 -translate-y-1/2 rotate-0 rounded-full bg-zinc-800 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
              <div className="absolute left-1/2 top-1/2 h-[270px] w-7 -translate-x-1/2 -translate-y-1/2 rotate-60 rounded-full bg-zinc-800 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
              <div className="absolute left-1/2 top-1/2 h-[270px] w-7 -translate-x-1/2 -translate-y-1/2 -rotate-60 rounded-full bg-zinc-800 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
            </div>

            <div className="absolute bottom-0 left-8 h-9 w-24 rounded-full bg-black/35 blur-xl" />
            <div className="absolute bottom-0 right-8 h-9 w-24 rounded-full bg-black/35 blur-xl" />

            <span className="burner-spark left-[22%] top-[28%]" />
            <span className="burner-spark burner-spark-delay left-[78%] top-[34%]" />
            <span className="burner-spark burner-spark-slow left-[64%] top-[12%]" />
            <span className="burner-spark burner-spark-delay left-[32%] top-[8%]" />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {dashboardStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-gray-500">
                    {item.label}
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold text-gray-950">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-xs font-bold text-gray-400">
                    {item.description}
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="space-y-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-gray-950">
                Menu Quick Checks
              </h3>
              <p className="mt-1 text-sm font-medium text-gray-500">
                Latest saved menu items from your menu manager.
              </p>
            </div>

            <Link
              href="/dashboard/menu"
              className="inline-flex items-center justify-center rounded-2xl bg-orange-50 px-4 py-3 text-sm font-extrabold text-orange-600 transition hover:bg-orange-100"
            >
              View Full Menu
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {quickCheckItems.map((item) => {
              const categoryName = Array.isArray(item.menu_categories)
                ? item.menu_categories[0]?.name
                : item.menu_categories?.name;

              return (
                <article
                  key={item.id}
                  style={menuCardBackground}
                  className="overflow-hidden rounded-[28px] border border-orange-100 bg-white bg-cover bg-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-72 bg-white/10 p-3 sm:h-80">
                    {item.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="h-full w-full rounded-2xl object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/60 text-orange-300">
                        <Utensils size={46} />
                      </div>
                    )}

                    <div className="absolute right-4 top-4 flex flex-col items-end gap-2">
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
                        <h4 className="text-lg font-extrabold text-gray-950">
                          {item.name}
                        </h4>

                        <p className="mt-1 text-xs font-bold text-gray-400">
                          {categoryName ?? "Uncategorized"}
                        </p>
                      </div>

                      <p className="shrink-0 text-lg font-extrabold text-orange-600">
                        MWK {Number(item.selling_price ?? 0).toLocaleString()}
                      </p>
                    </div>

                    <p className="mt-4 line-clamp-2 min-h-[44px] text-sm font-bold leading-6 text-gray-800 italic">
                      {item.description || "No description added yet."}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 text-xs font-bold text-gray-500">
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

            {quickCheckItems.length === 0 && (
              <div className="col-span-full rounded-[28px] border border-dashed border-orange-200 bg-orange-50/50 p-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-orange-600">
                  <Utensils size={26} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-gray-950">
                  No quick checks yet
                </h3>
                <p className="mt-2 text-sm font-medium text-gray-500">
                  Add a menu item and it will appear on this dashboard.
                </p>
                <Link
                  href="/dashboard/menu/items"
                  className="mt-6 inline-flex rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600"
                >
                  Add Menu Item
                </Link>
              </div>
            )}
          </div>
      </section>
    </div>
  );
}
