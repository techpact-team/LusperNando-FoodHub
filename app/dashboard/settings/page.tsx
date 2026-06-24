import { Settings } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

const settings = [
  {
    title: "General Settings",
    description: "Business preferences, currency and system rules.",
  },
  {
    title: "Branch Settings",
    description: "Manage branch-level preferences in later sprints.",
  },
  {
    title: "Receipt Settings",
    description: "Configure receipts and kitchen ticket format later.",
  },
  {
    title: "Security Settings",
    description: "Control sessions, permissions and access rules later.",
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="System"
        title="Settings"
        description="Configure FoodHub OS system preferences. Most settings will be activated in later sprints."
        icon={<Settings size={28} />}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {settings.map((item) => (
          <div
            key={item.title}
            className="rounded-[32px] border border-orange-100 bg-white p-7 shadow-sm"
          >
            <div className="mb-5 inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-orange-600">
              Coming Soon
            </div>

            <h3 className="text-xl font-extrabold text-gray-950">
              {item.title}
            </h3>

            <p className="mt-2 text-sm font-medium leading-6 text-gray-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}