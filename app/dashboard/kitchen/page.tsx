import { ChefHat, Clock, ClipboardList } from "lucide-react";
import { requireUser } from "@/lib/auth/require-user";
import { hasPermission } from "@/lib/permissions/permissions";
import { AccessDenied } from "@/components/layout/access-denied";
import { OverviewCard } from "@/components/dashboard/overview-card";
import { Badge } from "@/components/ui/badge";

export default async function KitchenPage() {
  const current = await requireUser();

  if (!hasPermission(current.roleName, "kitchen.view")) {
    return <AccessDenied description="Kitchen placeholder access is assigned to Chef / Kitchen Staff in Sprint 1." />;
  }

  return (
    <div className="grid gap-6">
      <section className="flex flex-col gap-4 rounded-3xl border border-gold-100 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400 text-ink">
            <ChefHat className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <Badge tone="gold">Chef module placeholder</Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">Kitchen</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Sprint 1 only confirms role-based access. Kitchen tickets and order workflows are intentionally not built yet.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <OverviewCard title="Kitchen tickets" description="Ticket queues arrive in a later sprint after sales is defined." icon={ClipboardList} status="Coming soon" muted />
        <OverviewCard title="Preparation timing" description="Prep timers and station performance are not part of Sprint 1." icon={Clock} status="Coming soon" muted />
      </div>
    </div>
  );
}
