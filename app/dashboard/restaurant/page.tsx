import { Store } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

export default function RestaurantProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Restaurant Setup"
        title="Restaurant Profile"
        description="Manage the core business details for Luspernando Food Hub."
        icon={<Store size={28} />}
      />

      <div className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h3 className="text-2xl font-extrabold text-gray-950">
            Business Information
          </h3>
          <p className="mt-1 text-sm font-medium text-gray-500">
            These details identify your restaurant inside FoodHub OS.
          </p>
        </div>

        <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-gray-700">
              Restaurant Name
            </label>
            <input
              defaultValue="Luspernando Food Hub"
              className="mt-2 h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Legal Name
            </label>
            <input
              defaultValue="Luspernando Food Hub"
              className="mt-2 h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Phone Number
            </label>
            <input
              defaultValue="999916443"
              className="mt-2 h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Email Address
            </label>
            <input
              placeholder="Enter email address"
              className="mt-2 h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Currency
            </label>
            <input
              defaultValue="MWK"
              className="mt-2 h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              Timezone
            </label>
            <input
              defaultValue="Africa/Blantyre"
              className="mt-2 h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-bold text-gray-700">
              Address
            </label>
            <textarea
              defaultValue="Chikanda"
              className="mt-2 min-h-[130px] w-full rounded-2xl border border-gray-200 bg-white p-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="button"
              className="rounded-2xl bg-orange-500 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}