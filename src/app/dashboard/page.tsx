"use client";

import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { DashboardOverview } from "@/features/dashboard/DashboardOverview";
import { useDashboardStore } from "@/stores/useDashboardStore";

export default function DashboardPage() {
  const { fetchDashboard, region, dataSource } = useDashboardStore();

  useEffect(() => {
    fetchDashboard();
  }, [region, dataSource, fetchDashboard]);

  return (
    <>
      <Header
        title="오버뷰"
        description="글로벌 음악 트렌드의 실시간 스냅샷"
        onRefresh={fetchDashboard}
      />
      <DashboardOverview />
    </>
  );
}
