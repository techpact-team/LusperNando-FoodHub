import type { Branch, Profile, Role, Staff } from "@/types/database";
import { deactivateStaffAction, updateStaffAction } from "@/services/staff-service";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StaffForm } from "./staff-form";

function statusTone(status: string) {
  if (status === "active") return "green" as const;
  if (status === "dismissed") return "red" as const;
  return "amber" as const;
}

function prettyDate(value: string | null) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(`${value}T00:00:00`));
}

export function StaffTable({
  staff,
  branches,
  profiles,
  roles,
  canManage,
}: {
  staff: Staff[];
  branches: Branch[];
  profiles: Profile[];
  roles: Role[];
  canManage: boolean;
}) {
  const branchNames = new Map(branches.map((branch) => [branch.id, branch.name]));

  if (!staff.length) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-8 text-center">
          <p className="text-lg font-extrabold text-ink">No staff records yet</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Add operational staff records here. Login credentials can be linked later without blocking the staff register.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {staff.map((member) => (
        <Card key={member.id}>
          <CardContent className="p-5">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-center">
              <div>
                <p className="font-extrabold text-ink">{member.full_name}</p>
                <p className="mt-1 text-sm text-slate-500">{member.phone ?? "No phone captured"}</p>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-slate-400">Position</p>
                <p className="mt-1 text-sm font-bold text-slate-700">{member.position ?? "Not assigned"}</p>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-slate-400">Branch</p>
                <p className="mt-1 text-sm font-bold text-slate-700">
                  {member.branch_id ? branchNames.get(member.branch_id) ?? "Unknown branch" : "No branch"}
                </p>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-slate-400">Start date</p>
                <p className="mt-1 text-sm font-bold text-slate-700">{prettyDate(member.start_date)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <Badge tone={statusTone(member.employment_status)}>{member.employment_status}</Badge>
                {!canManage ? <span className="text-sm font-bold text-slate-400">View only</span> : null}
              </div>
            </div>

            {canManage ? (
              <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
                <details className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <summary className="cursor-pointer list-none text-sm font-extrabold text-ink">
                    Edit staff details
                  </summary>
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
                    <StaffForm
                      action={updateStaffAction}
                      branches={branches}
                      profiles={profiles}
                      roles={roles}
                      staff={member}
                      submitLabel="Save staff changes"
                    />
                  </div>
                </details>
                {member.employment_status === "active" ? (
                  <form action={deactivateStaffAction}>
                    <input type="hidden" name="staff_id" value={member.id} />
                    <Button type="submit" variant="secondary" size="sm">
                      Deactivate
                    </Button>
                  </form>
                ) : null}
              </div>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
