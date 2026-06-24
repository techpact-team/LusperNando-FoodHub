"use client";

import { useState } from "react";
import Image from "next/image";
import { Bell, Grid3X3, LogOut } from "lucide-react";
import { AppLauncher } from "./app-launcher";
import type { CurrentUser } from "@/lib/auth/get-current-user";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type TopbarProps = {
  user: CurrentUser;
};

export function Topbar({ user }: TopbarProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const initials = user.fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-[#0f172a]">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white">
            <Image
              src="/nando.png"
              alt="LusperNando logo"
              width={48}
              height={48}
              priority
              className="h-full w-full object-contain p-1.5"
            />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              FoodHub OS
            </h1>
          </div>
        </div>

        <div className="relative flex items-center gap-4">

          <button
            onClick={() => setOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-300/30 bg-orange-500/20 text-orange-100 hover:bg-orange-500/30"
          >
            <Grid3X3 size={22} />
          </button>

          <button className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Bell size={19} />
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-extrabold text-gray-900">
            {initials}
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white hover:bg-white/10"
          >
            <LogOut size={17} />
            Logout
          </button>

          {open && <AppLauncher role={user.role} onClose={() => setOpen(false)} />}
        </div>
      </div>
    </header>
  );
}
