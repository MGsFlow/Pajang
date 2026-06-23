"use client";

import { Header } from "@/components/layout/Header";
import { ChartsPage } from "@/features/charts/ChartsPage";
import { useDashboardStore } from "@/stores/useDashboardStore";

export default function ChartsRoute() {
  const { fetchCharts, region } = useDashboardStore();

  return (
    <>
      <Header
        title="인기 100"
        description="여러 플랫폼 통합 차트 순위"
        onRefresh={fetchCharts}
      />
      <ChartsPage />
    </>
  );
}
