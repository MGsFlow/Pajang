"use client";

import { Header } from "@/components/layout/Header";
import { DiscoveryPage } from "@/features/discovery/DiscoveryPage";
import { useDashboardStore } from "@/stores/useDashboardStore";

export default function DiscoveryRoute() {
  const { fetchDiscovery } = useDashboardStore();

  return (
    <>
      <Header
        title="음악 탐색"
        description="맞춤 추천과 이번 주 신곡"
        onRefresh={fetchDiscovery}
      />
      <DiscoveryPage />
    </>
  );
}
