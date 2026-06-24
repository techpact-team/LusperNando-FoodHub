import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

const roles = [
  {
    name: "Owner / Admin",
    description: "Full access to FoodHub OS foundation modules.",
    allowed: [
      "Overview",
      "Restaurant Profile",
      "Staff Management",
      "Roles & Access",
      "Settings",
      "Audit Logs",
    ],
    restricted: [],
  },
  {
    name: "Supervisor",
    description: "Operational role for daily restaurant control.",
    allowed: ["Overview"],
    restricted: [
      "Restaurant editing",
      "Roles management",
      "System settings",
      "Audit management",
    ],
  },
  {
    name: "Cashier",
    description: "Handles sales and payments in later sprints.",
    allowed: ["Overview"],
    restricted: [
      "Stock control",
      "Expenses",
      "Restaurant settings",
      "Roles",
      "Audit logs",
    ],
  },
  {
    name: "Chef / Kitchen Staff",
    description: "Handles kitchen tickets in later sprints.",
    allowed: ["Kitchen module later"],
    restricted: [
      "Cash",
      "Sales management",
      "Stock control",
      "Settings",
      "Audit logs",
    ],
  },
];

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Access Control"
        title="Roles & Access"
        description="Clearly separate owner, supervisor, cashier and chef responsibilities."
        icon={<ShieldCheck size={28} />}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {roles.map((role) => (
          <div
            key={role.name}
            className="rounded-[32px] border border-orange-100 bg-white p-7 shadow-sm"
          >
            <h3 className="text-2xl font-extrabold text-gray-950">
              {role.name}
            </h3>

            <p className="mt-2 text-sm font-medium leading-6 text-gray-500">
              {role.description}
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-green-50 p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-green-600">
                  Allowed Access
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {role.allowed.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-green-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-red-50 p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                  Restricted Access
                </p>

                {role.restricted.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {role.restricted.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-red-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm font-bold text-gray-500">
                    No restrictions for owner/admin.
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}