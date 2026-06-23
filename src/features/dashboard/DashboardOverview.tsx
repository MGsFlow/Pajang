"use client";

import { motion } from "framer-motion";
import { Music, Disc3, Users, Sparkles } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { TrackRow } from "@/components/ui/TrackRow";
import { StatCardSkeleton, TrackRowSkeleton } from "@/components/ui/Skeleton";
import { GenreRadar } from "@/components/charts/GenreRadar";
import { MoodSpectrum } from "@/components/charts/MoodSpectrum";
import { TrendLine } from "@/components/charts/TrendLine";
import { PlatformCompareChart } from "@/components/charts/PlatformCompareChart";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { ChartTypeToggle } from "@/components/ui/ChartTypeToggle";
import { formatNumber } from "@/lib/utils/format";
import { formatMoodLabel } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { artistDetailHref } from "@/components/ui/TrackRow";
import { Badge } from "@/components/ui/Badge";
import { RELEASE_TYPE_LABELS } from "@/lib/constants";

export function DashboardOverview() {
  const {
    tracks,
    artists,
    genreStats,
    moodDistribution,
    stats,
    platformComparison,
    releases,
    trendPoints,
    isLoading,
    region,
  } = useDashboardStore();

  return (
    <div className="space-y-6 p-6">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 glow-accent surface-neon"
      >
        <div className="relative z-10">
          <Badge variant="accent" className="mb-3">오늘의 펄스</Badge>
          <h2 className="text-2xl font-bold text-gradient-warm">
            지금 전 세계가 듣고 있는 음악
          </h2>
          <p className="mt-1 max-w-lg text-sm text-muted">
            Spotify · Apple Music · Last.fm 데이터를 통합 분석하여
            실시간 트렌드와 장르·감성 분포를 한눈에 확인하세요.
          </p>
          {tracks[0] && (
            <div className="mt-4 flex items-center gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-xl">
                <Image
                  src={tracks[0].artworkUrl}
                  alt={tracks[0].title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div>
                <p className="text-lg font-semibold">#1 {tracks[0].title}</p>
                <p className="text-sm text-muted">{tracks[0].artist}</p>
              </div>
            </div>
          )}
        </div>
        <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-accent-secondary/10 blur-3xl" />
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {isLoading || !stats ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              label="분석 트랙"
              value={stats.totalTracksAnalyzed}
              change={12}
              icon={Music}
              accent="coral"
            />
            <StatCard
              label="고유 아티스트"
              value={stats.uniqueArtists}
              change={8}
              icon={Users}
              accent="cyan"
            />
            <StatCard
              label="평균 인기도"
              value={`${stats.avgPopularity}%`}
              change={-3}
              icon={Sparkles}
              accent="lime"
            />
            <StatCard
              label="지배 장르"
              value={stats.dominantGenre}
              icon={Disc3}
              accent="purple"
            />
          </>
        )}
      </div>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="🔥 실시간 인기 트랙"
            description="지역별 차트 통합 순위"
          />
          <div className="divide-y divide-border-subtle [&>div]:py-0">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <TrackRowSkeleton key={i} />
                ))
              : tracks.slice(0, 8).map((track) => (
                  <TrackRow key={track.id} track={track} />
                ))}
          </div>
        </Card>

        <Card>
          <CardHeader
            title="🎭 감성 스펙트럼"
            description={
              stats
                ? `주요 감성: ${formatMoodLabel(stats.dominantMood)}`
                : undefined
            }
          />
          {moodDistribution.length > 0 ? (
            <MoodSpectrum data={moodDistribution} />
          ) : (
            <div className="flex h-48 items-center justify-center text-sm text-muted">
              로딩 중...
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="📊 장르 레이더"
            description="장르별 트랙 수와 오디오 특성"
            action={<ChartTypeToggle compact />}
          />
          <GenreRadar data={genreStats} />
        </Card>

        <Card>
          <CardHeader title="📈 30일 트렌드 지수" description="글로벌 음악 소비 지수" />
          <TrendLine data={trendPoints} />
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader title="🚀 급상승 아티스트" description="상승 지수 기준" />
          <div className="space-y-3">
            {artists.slice(0, 5).map((artist, i) => (
              <Link
                key={artist.id}
                href={artistDetailHref(artist.id, artist.name, region)}
                className="flex items-center gap-3 rounded-xl px-1 py-1 transition-colors hover:bg-card-hover"
              >
                <span className="w-5 text-center text-xs font-mono text-muted">
                  {i + 1}
                </span>
                <div className="relative h-9 w-9 overflow-hidden rounded-full bg-card-hover">
                  <Image
                    src={artist.imageUrl}
                    alt={artist.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{artist.name}</p>
                  <p className="text-[10px] text-muted">
                    {artist.genres.join(" · ")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-success">+{artist.velocity}%</p>
                  <p className="text-[10px] text-muted">
                    {formatNumber(artist.monthlyListeners ?? 0)}명
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="🔄 플랫폼 간 비교" description="차트 겹침률과 고유 트랙 수" />
          <PlatformCompareChart data={platformComparison} />
        </Card>

        <Card>
          <CardHeader title="💿 이번 주 신곡" description="신곡 레이더" />
          <div className="space-y-3">
            {releases.map((release) => (
              <div key={release.id} className="flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-card-hover">
                  <Image
                    src={release.artworkUrl}
                    alt={release.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{release.title}</p>
                  <p className="text-xs text-muted">{release.artist}</p>
                </div>
                <Badge variant="default">{RELEASE_TYPE_LABELS[release.type] ?? release.type}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
