"use client";

import { Header } from "@/components/layout/Header";
import { AnalyticsPage } from "@/features/analytics/AnalyticsPage";
import { useDashboardStore } from "@/stores/useDashboardStore";

export default function AnalyticsRoute() {
  const { fetchAnalytics } = useDashboardStore();

  return (
    <>
      <Header
        title="심층 분석"
        description="오디오 특성 · 청취 패턴 · 시대별 트렌드"
        onRefresh={fetchAnalytics}
      />
      <AnalyticsPage />
    </>
  );
}
