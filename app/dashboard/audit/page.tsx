import { ClipboardList } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

const logs = [
  {
    action: "System initialized",
    user: "Owner / Admin",
    time: "Sprint 1",
    description: "FoodHub OS foundation dashboard created.",
  },
];

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Accountability"
        title="Audit Logs"
        description="Track important actions made by users inside the system."
        icon={<ClipboardList size={28} />}
      />

      <div className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <h3 className="text-2xl font-extrabold text-gray-950">
            Activity Timeline
          </h3>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Real audit logs will connect to Supabase after the UI foundation is stable.
          </p>
        </div>

        <div className="space-y-4">
          {logs.map((log) => (
            <div
              key={log.action}
              className="flex gap-4 rounded-3xl border border-orange-100 bg-orange-50/50 p-5"
            >
              <div className="mt-1 h-3 w-3 rounded-full bg-orange-500" />

              <div>
                <h4 className="font-extrabold text-gray-950">
                  {log.action}
                </h4>

                <p className="mt-1 text-sm font-medium text-gray-500">
                  {log.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-gray-600">
                    {log.user}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-orange-600">
                    {log.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}