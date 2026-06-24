import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "slate",
}: {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  tone?: "gold" | "green" | "slate" | "amber";
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-ink">{value}</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
        <Badge tone={tone} className="mt-4">
          {description}
        </Badge>
      </CardContent>
    </Card>
  );
}
