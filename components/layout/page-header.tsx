import { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  icon,
  action,
}: PageHeaderProps) {
  return (
    <div className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          {icon && (
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              {icon}
            </div>
          )}

          <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-orange-500">
            {eyebrow}
          </p>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-950">
            {title}
          </h2>

          <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-gray-500">
            {description}
          </p>
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}