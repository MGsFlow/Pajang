"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { AuthHydrator } from "@/components/auth/AuthHydrator";
import { AutoRefresh } from "@/components/layout/AutoRefresh";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="gradient-mesh flex h-screen overflow-hidden">
      <AuthHydrator />
      <AutoRefresh />
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
