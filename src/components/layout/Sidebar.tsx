"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Trophy,
  BarChart3,
  Users,
  Compass,
  Search,
  PanelLeftClose,
  PanelLeft,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { NAV_ITEMS } from "@/lib/constants";
import { useUIStore } from "@/stores/useUIStore";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { Badge } from "@/components/ui/Badge";
import { DATA_MODE_LABELS } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { DataSourceSelectInline } from "@/components/ui/DataSourceSelect";
import { SettingsPanel } from "@/components/ui/SettingsPanel";

const iconMap = {
  LayoutDashboard,
  Trophy,
  BarChart3,
  Users,
  Compass,
  Search,
} as const;

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const dataMode = useDashboardStore((s) => s.dataMode);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
    router.refresh();
  };

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border bg-card/60 backdrop-blur-xl transition-all duration-300",
        sidebarCollapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className="flex h-16 items-center border-b border-border px-3">
        <Logo collapsed={sidebarCollapsed} size="sm" />
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "nav-active-glow bg-accent/12 text-accent"
                  : "text-muted hover:bg-card-hover hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive && "text-accent"
                )}
              />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3 space-y-2">
        {!sidebarCollapsed && user && (
          <div className="rounded-xl border border-border-subtle bg-card-hover px-3 py-2.5">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-[10px] text-muted">{user.email}</p>
          </div>
        )}
        {!sidebarCollapsed && (
          <>
            <ThemeToggle />
            <DataSourceSelectInline />
            <SettingsPanel />
            <div className="rounded-xl border border-border-subtle bg-card-hover p-3">
              <p className="text-[10px] text-muted">데이터 상태</p>
              <Badge
                variant={dataMode === "live" ? "success" : "warning"}
                className="mt-1.5"
              >
                {dataMode === "live" ? DATA_MODE_LABELS.live : DATA_MODE_LABELS.mock}
              </Badge>
            </div>
          </>
        )}
        {sidebarCollapsed && (
          <div className="flex justify-center">
            <ThemeToggle compact />
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
          title="로그아웃"
        >
          <LogOut className="h-4 w-4" />
          {!sidebarCollapsed && <span className="text-xs">로그아웃</span>}
        </button>
        <button
          onClick={toggleSidebar}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-muted transition-colors hover:bg-card-hover hover:text-accent"
        >
          {sidebarCollapsed ? (
            <PanelLeft className="h-4 w-4" />
          ) : (
            <>
              <PanelLeftClose className="h-4 w-4" />
              <span className="text-xs">접기</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
