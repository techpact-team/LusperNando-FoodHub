import { ReactNode } from "react";
import { Topbar } from "./topbar";
import type { CurrentUser } from "@/lib/auth/get-current-user";

type AppShellProps = {
  children: ReactNode;
  user: CurrentUser;
};

export function AppShell({ children, user }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#fff7ed]">
      <Topbar user={user} />

      <main className="mx-auto max-w-[1440px] px-8 py-8">
        {children}
      </main>
    </div>
  );
}