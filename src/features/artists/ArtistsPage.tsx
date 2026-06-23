"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { artistDetailHref } from "@/components/ui/TrackRow";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { formatNumber } from "@/lib/utils/format";
import { TrendingUp, ArrowUpDown } from "lucide-react";

type SortKey = "velocity" | "popularity" | "listeners";

export function ArtistsPage() {
  const { artists, fetchArtists, region, dataSource } = useDashboardStore();
  const [sortBy, setSortBy] = useState<SortKey>("velocity");

  useEffect(() => {
    fetchArtists();
  }, [fetchArtists, region, dataSource]);

  const sortedArtists = useMemo(() => {
    return [...artists].sort((a, b) => {
      if (sortBy === "velocity") return b.velocity - a.velocity;
      if (sortBy === "popularity") return b.popularity - a.popularity;
      return (b.monthlyListeners ?? 0) - (a.monthlyListeners ?? 0);
    });
  }, [artists, sortBy]);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">급상승 아티스트</h2>
          <p className="text-sm text-muted">
            상승 지수로 급부상 중인 아티스트를 추적합니다. 스트리밍 증가율, 차트 진입, 화제성을 종합해 산출합니다.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-3.5 w-3.5 text-muted" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-accent"
          >
            <option value="velocity">상승 지수순</option>
            <option value="popularity">인기도순</option>
            <option value="listeners">월간 리스너순</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedArtists.map((artist, i) => (
          <Link key={artist.id} href={artistDetailHref(artist.id, artist.name, region)}>
          <Card glow={i === 0} className="transition-colors hover:border-accent/30">
            <div className="flex items-start gap-4">
              <div className="relative h-16 w-16 shrink-0">
                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-card-hover">
                  <Image
                    src={artist.imageUrl}
                    alt={artist.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="absolute -right-1.5 -top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-accent text-[10px] font-bold text-white shadow-md shadow-accent/30">
                  {i + 1}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold">{artist.name}</h3>
                <p className="text-xs text-muted">{artist.genres.join(" · ")}</p>
                <div className="mt-2 flex items-center gap-1 text-success">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span className="text-sm font-bold">+{artist.velocity}%</span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4">
              <div>
                <p className="text-[10px] text-muted">월간 리스너</p>
                <p className="text-sm font-semibold">
                  {formatNumber(artist.monthlyListeners ?? 0)}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-muted">팔로워</p>
                <p className="text-sm font-semibold">
                  {formatNumber(artist.followers ?? 0)}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-muted">인기도</p>
                <p className="text-sm font-semibold">{artist.popularity}/100</p>
              </div>
              <div>
                <p className="text-[10px] text-muted">대표곡</p>
                <p className="truncate text-sm font-semibold">{artist.topTrack}</p>
              </div>
            </div>

            <div className="mt-3">
              <div className="h-1.5 overflow-hidden rounded-full bg-card-hover">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent via-accent-tertiary to-accent-secondary"
                  style={{ width: `${artist.popularity}%` }}
                />
              </div>
            </div>
          </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
