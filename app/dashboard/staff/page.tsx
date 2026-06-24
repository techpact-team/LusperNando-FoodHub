import { Plus, Search, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";

const staff = [
  {
    name: "Example Supervisor",
    position: "Supervisor",
    phone: "Not added",
    status: "Active",
  },
  {
    name: "Example Cashier",
    position: "Cashier",
    phone: "Not added",
    status: "Active",
  },
  {
    name: "Example Chef",
    position: "Chef",
    phone: "Not added",
    status: "Active",
  },
];

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="People"
        title="Staff Management"
        description="Manage staff records, positions, employment status and future login access."
        icon={<Users size={28} />}
        action={
          <button className="flex items-center gap-2 rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange-600">
            <Plus size={17} />
            Add Staff
          </button>
        }
      />

      <div className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-extrabold text-gray-950">
              Team Records
            </h3>
            <p className="mt-1 text-sm font-medium text-gray-500">
              Staff can exist here even before they receive login access.
            </p>
          </div>

          <div className="relative w-full md:w-[360px]">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search staff..."
              className="h-12 w-full rounded-2xl border border-gray-200 bg-white pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-orange-50 text-xs font-extrabold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Position</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 bg-white">
              {staff.map((member) => (
                <tr key={member.name}>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-100 text-sm font-extrabold text-orange-700">
                        {member.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <div>
                        <p className="font-extrabold text-gray-950">
                          {member.name}
                        </p>
                        <p className="text-xs font-bold text-gray-400">
                          Staff record
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-600">
                    {member.position}
                  </td>

                  <td className="px-6 py-5 font-bold text-gray-500">
                    {member.phone}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-extrabold text-green-600">
                      {member.status}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-right">
                    <button className="font-extrabold text-orange-600 hover:text-orange-700">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}