"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { GenreRadar } from "@/components/charts/GenreRadar";
import { MoodSpectrum } from "@/components/charts/MoodSpectrum";
import { TrendLine } from "@/components/charts/TrendLine";
import { HeatmapChart } from "@/components/charts/HeatmapChart";
import { DecadeTimeline } from "@/components/charts/DecadeTimeline";
import { ChartTypeToggle } from "@/components/ui/ChartTypeToggle";
import { useDashboardStore } from "@/stores/useDashboardStore";

export function AnalyticsPage() {
  const {
    genreStats,
    moodDistribution,
    heatmap,
    trendPoints,
    decadeSnapshots,
    fetchAnalytics,
    region,
    dataSource,
  } = useDashboardStore();

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics, region, dataSource]);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">심층 분석</h2>
          <p className="text-sm text-muted">
            오디오 특성, 청취 패턴, 시대별 트렌드를 깊이 있게 살펴봅니다
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted">차트 유형</span>
          <ChartTypeToggle />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="장르 레이더" description="장르별 분포와 에너지·긍정도" />
          <GenreRadar data={genreStats} />
        </Card>
        <Card>
          <CardHeader title="감성 스펙트럼" description="차트 트랙의 감성 분포" />
          <MoodSpectrum data={moodDistribution} />
        </Card>
      </div>

      <Card>
        <CardHeader
          title="청취 히트맵"
          description="요일과 시간대별 스트리밍 활동 강도"
        />
        <HeatmapChart data={heatmap} />
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="30일 트렌드 지수" description="글로벌 음악 소비 추이" />
          <TrendLine data={trendPoints} color="var(--accent-secondary)" />
        </Card>
        <Card>
          <CardHeader
            title="시대별 타임머신"
            description="연대별 음악 트렌드 비교"
          />
          <DecadeTimeline data={decadeSnapshots} />
        </Card>
      </div>
    </div>
  );
}
