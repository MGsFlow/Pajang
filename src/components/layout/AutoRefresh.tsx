"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { useUIStore } from "@/stores/useUIStore";

export function AutoRefresh() {
  const pathname = usePathname();
  const autoRefreshMinutes = useUIStore((s) => s.autoRefreshMinutes);
  const region = useDashboardStore((s) => s.region);
  const dataSource = useDashboardStore((s) => s.dataSource);

  useEffect(() => {
    if (!autoRefreshMinutes) return;

    const run = () => {
      const state = useDashboardStore.getState();
      if (pathname === "/dashboard") void state.fetchDashboard();
      else if (pathname === "/dashboard/charts") void state.fetchCharts();
      else if (pathname === "/dashboard/analytics") void state.fetchAnalytics();
      else if (pathname === "/dashboard/artists") void state.fetchArtists();
      else if (pathname === "/dashboard/discovery") void state.fetchDiscovery();
    };

    const ms = autoRefreshMinutes * 60 * 1000;
    const id = setInterval(run, ms);
    return () => clearInterval(id);
  }, [pathname, autoRefreshMinutes, region, dataSource]);

  return null;
}
