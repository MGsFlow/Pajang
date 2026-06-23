"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { TrackRow } from "@/components/ui/TrackRow";
import { TrackRowSkeleton } from "@/components/ui/Skeleton";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { Badge } from "@/components/ui/Badge";
import { DATA_MODE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";
import { Filter, TrendingUp } from "lucide-react";

export function ChartsPage() {
  const { tracks, isLoading, dataMode, fetchCharts, region, dataSource } =
    useDashboardStore();

  const [genreFilter, setGenreFilter] = useState("all");
  const [rankChangeOnly, setRankChangeOnly] = useState(false);

  useEffect(() => {
    fetchCharts();
  }, [fetchCharts, region, dataSource]);

  const genres = useMemo(() => {
    const set = new Set(tracks.map((t) => t.genre).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [tracks]);

  const filteredTracks = useMemo(() => {
    return tracks.filter((t) => {
      if (genreFilter !== "all" && t.genre !== genreFilter) return false;
      if (rankChangeOnly && (!t.rankChange || t.rankChange === 0)) return false;
      return true;
    });
  }, [tracks, genreFilter, rankChangeOnly]);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">글로벌 인기 100</h2>
          <p className="text-sm text-muted">
            여러 플랫폼 차트를 통합한 순위 · 실시간 업데이트
          </p>
        </div>
        <Badge variant={dataMode === "live" ? "success" : "warning"}>
          {dataMode === "live" ? DATA_MODE_LABELS.live : DATA_MODE_LABELS.hybrid}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Filter className="h-3.5 w-3.5" />
          필터
        </div>
        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs outline-none focus:border-accent"
        >
          <option value="all">모든 장르</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setRankChangeOnly((v) => !v)}
          className={cn(
            "inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all",
            rankChangeOnly
              ? "border-success/40 bg-success/10 text-success"
              : "border-border bg-card text-muted hover:text-foreground"
          )}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          순위 변동만
        </button>
      </div>

      <Card>
        <CardHeader
          title="전체 순위"
          description={`${filteredTracks.length}곡 표시 · 총 ${tracks.length}곡`}
        />
        <div className="divide-y divide-border-subtle [&>div]:py-0">
          {isLoading
            ? Array.from({ length: 15 }).map((_, i) => (
                <TrackRowSkeleton key={i} />
              ))
            : filteredTracks.length > 0
              ?                 filteredTracks.map((track) => (
                  <TrackRow key={track.id} track={track} />
                ))
              : (
                <p className="py-12 text-center text-sm text-muted">
                  필터 조건에 맞는 트랙이 없습니다
                </p>
              )}
        </div>
      </Card>
    </div>
  );
}
