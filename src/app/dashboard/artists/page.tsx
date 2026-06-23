"use client";

import { Header } from "@/components/layout/Header";
import { ArtistsPage } from "@/features/artists/ArtistsPage";
import { useDashboardStore } from "@/stores/useDashboardStore";

export default function ArtistsRoute() {
  const { fetchArtists } = useDashboardStore();

  return (
    <>
      <Header
        title="아티스트"
        description="상승 지수 기반 급상승 아티스트 추적"
        onRefresh={fetchArtists}
      />
      <ArtistsPage />
    </>
  );
}
