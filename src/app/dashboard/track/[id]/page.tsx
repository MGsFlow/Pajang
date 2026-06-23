"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrackRow, artistDetailHref } from "@/components/ui/TrackRow";
import { TrackRowSkeleton } from "@/components/ui/Skeleton";
import { InsightCard } from "@/components/ui/InsightCard";
import { AudioFeatureRadar } from "@/components/charts/AudioFeatureRadar";
import { RankHistoryChart } from "@/components/charts/RankHistoryChart";
import { formatDate, formatDuration } from "@/lib/utils/format";
import type { TrackDetailResponse } from "@/lib/detail";
import type { AudioFeatures } from "@/types/music";

function FeatureBar({
  label,
  value,
  avg,
}: {
  label: string;
  value: number;
  avg?: number;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-muted">{label}</span>
        <span className="font-medium">{Math.round(value * 100)}%</span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-card-hover">
        {avg !== undefined && (
          <div
            className="absolute top-0 h-full w-0.5 bg-accent-secondary/80"
            style={{ left: `${avg * 100}%` }}
          />
        )}
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-tertiary"
          style={{ width: `${value * 100}%` }}
        />
      </div>
    </div>
  );
}

function TrackDetailContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = decodeURIComponent(params.id as string);
  const region = (searchParams.get("region") ?? "kr") as string;
  const title = searchParams.get("title") ?? "";
  const artist = searchParams.get("artist") ?? "";

  const [data, setData] = useState<TrackDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams({ region });
    if (title) q.set("title", title);
    if (artist) q.set("artist", artist);

    fetch(`/api/tracks/${encodeURIComponent(id)}?${q}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "불러오기 실패");
        setData(json);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "오류"))
      .finally(() => setLoading(false));
  }, [id, region, title, artist]);

  if (loading) {
    return (
      <div className="p-6">
        <TrackRowSkeleton />
        <TrackRowSkeleton />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 text-center">
        <p className="text-danger">{error ?? "트랙을 찾을 수 없습니다"}</p>
        <Link href="/dashboard/charts" className="mt-4 inline-block text-sm text-accent">
          차트로 돌아가기
        </Link>
      </div>
    );
  }

  const { track, insight, rankHistory, similarTracks, chartAvgFeatures } = data;
  const f = track.audioFeatures;
  const artistId = `artist-${track.artist.split(/,|&/)[0].trim().replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div className="space-y-6 p-6">
      <Link
        href="/dashboard/charts"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        차트로 돌아가기
      </Link>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 glow-accent surface-neon">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl shadow-2xl shadow-accent/20">
            <Image src={track.artworkUrl} alt={track.title} fill className="object-cover" unoptimized />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap gap-2">
              {track.rank && <Badge variant="accent">#{track.rank} 차트</Badge>}
              <Badge variant="accent">{insight.moodLabel}</Badge>
              {track.genre && <Badge variant="default">{track.genre}</Badge>}
            </div>
            <h1 className="mt-3 text-2xl font-bold text-gradient-warm">{track.title}</h1>
            <Link
              href={artistDetailHref(artistId, track.artist.split(/,|&/)[0].trim(), region)}
              className="mt-1 block text-lg text-muted hover:text-accent"
            >
              {track.artist}
            </Link>
            <p className="mt-1 text-sm text-muted">{track.album}</p>
            {track.externalUrl && (
              <div className="mt-4">
                <a href={track.externalUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary">
                    <ExternalLink className="h-4 w-4" />
                    Apple Music
                  </Button>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {track.popularity !== undefined && (
          <Card padding="sm">
            <p className="text-[10px] text-muted">인기도</p>
            <p className="text-xl font-bold">{track.popularity}%</p>
          </Card>
        )}
        {track.durationMs && (
          <Card padding="sm">
            <p className="text-[10px] text-muted">재생 시간</p>
            <p className="text-xl font-bold">{formatDuration(track.durationMs)}</p>
          </Card>
        )}
        {track.releaseDate && (
          <Card padding="sm">
            <p className="text-[10px] text-muted">발매일</p>
            <p className="text-xl font-bold">{formatDate(track.releaseDate)}</p>
          </Card>
        )}
        {f && (
          <Card padding="sm">
            <p className="text-[10px] text-muted">템포</p>
            <p className="text-xl font-bold">{Math.round(f.tempo)} BPM</p>
          </Card>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <InsightCard
          title="파장 인사이트"
          summary={insight.summary}
          highlights={insight.highlights}
          badge={insight.moodLabel}
        />

        <Card>
          <CardHeader title="7일 순위 추이" description="차트 순위 변화 (추정)" />
          <RankHistoryChart data={rankHistory} />
        </Card>
      </div>

      {f && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="오디오 특성 레이더" description="차트 평균과 비교" />
            <AudioFeatureRadar trackFeatures={f} avgFeatures={chartAvgFeatures} />
          </Card>
          <Card>
            <CardHeader title="특성 상세" description="세로 막대: 이 트랙 · 시안 선: 차트 평균" />
            <div className="space-y-4">
              {(
                [
                  ["에너지", "energy"],
                  ["긍정도", "valence"],
                  ["댄스 적합도", "danceability"],
                  ["어쿠스틱", "acousticness"],
                ] as [string, keyof AudioFeatures][]
              ).map(([label, key]) => (
                <FeatureBar
                  key={key}
                  label={label}
                  value={f[key] as number}
                  avg={chartAvgFeatures[key] as number}
                />
              ))}
            </div>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader title="비슷한 트랙" description="장르·오디오 특성 기반 추천" />
        <div className="divide-y divide-border-subtle">
          {similarTracks.length > 0 ? (
            similarTracks.map((t) => <TrackRow key={t.id} track={t} showRank={false} />)
          ) : (
            <p className="py-8 text-center text-sm text-muted">유사 트랙이 없습니다</p>
          )}
        </div>
      </Card>
    </div>
  );
}

export default function TrackDetailPage() {
  return (
    <>
      <Header title="트랙 분석" description="오디오 특성 · 순위 · 인사이트" />
      <Suspense fallback={<div className="p-6"><TrackRowSkeleton /></div>}>
        <TrackDetailContent />
      </Suspense>
    </>
  );
}
