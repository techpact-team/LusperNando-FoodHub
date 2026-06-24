import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function OverviewCard({
  title,
  description,
  icon: Icon,
  status = "Ready",
  muted = false,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  status?: string;
  muted?: boolean;
}) {
  return (
    <Card className={cn("transition hover:-translate-y-0.5 hover:shadow-premium", muted && "bg-slate-50/70")}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", muted ? "bg-white text-slate-500" : "bg-gold-400 text-ink")}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <Badge tone={muted ? "slate" : "gold"}>{status}</Badge>
        </div>
        <h3 className="mt-5 font-extrabold tracking-tight text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      </CardContent>
    </Card>
  );
}
