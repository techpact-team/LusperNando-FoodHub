"use client";

import Link from "next/link";
import {
  ClipboardList,
  LayoutDashboard,
  Search,
  Settings,
  ShieldCheck,
  Store,
  Users,
  X,
  Utensils,
} from "lucide-react";
import { hasPermission, type AppRole } from "@/lib/permissions/permissions";

const apps = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    permission: "dashboard.view",
    color: "bg-orange-50 text-orange-600 border-orange-100",
  },
  {
    title: "Restaurant",
    href: "/dashboard/restaurant",
    icon: Store,
    permission: "restaurant.manage",
    color: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    title: "Staff",
    href: "/dashboard/staff",
    icon: Users,
    permission: "staff.manage",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    title: "Roles",
    href: "/dashboard/roles",
    icon: ShieldCheck,
    permission: "roles.view",
    color: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    title: "Audit Logs",
    href: "/dashboard/audit",
    icon: ClipboardList,
    permission: "audit.view",
    color: "bg-red-50 text-red-600 border-red-100",
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    permission: "settings.view",
    color: "bg-slate-50 text-slate-600 border-slate-100",
  },
  {
  title: "Menu",
  href: "/dashboard/menu",
  icon: Utensils,
  permission: "menu.manage",
  color: "bg-orange-50 text-orange-600 border-orange-100",
},
];

type AppLauncherProps = {
  role: AppRole;
  onClose: () => void;
};

export function AppLauncher({ role, onClose }: AppLauncherProps) {
  const visibleApps = apps.filter((app) => hasPermission(role, app.permission));

  return (
    <>
      <button
        onClick={onClose}
        className="fixed inset-0 z-40 cursor-default bg-black/20 backdrop-blur-sm"
        aria-label="Close app launcher"
      />

      <div className="absolute right-0 top-16 z-50 w-[760px] overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-gray-100 p-5">
          <div className="relative flex-1">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search apps"
              className="h-14 w-full rounded-2xl border border-orange-200 bg-white pl-12 pr-4 text-base font-semibold outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <button
            onClick={onClose}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
          >
            <X size={22} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 p-7 md:grid-cols-4">
          {visibleApps.map((app) => {
            const Icon = app.icon;

            return (
              <Link
                key={app.title}
                href={app.href}
                onClick={onClose}
                className="rounded-3xl p-4 text-center transition hover:bg-orange-50"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border ${app.color}`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="mt-4 text-base font-extrabold text-gray-900">
                  {app.title}
                </h3>

              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}