"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrackRow, artistDetailHref } from "@/components/ui/TrackRow";
import { TrackRowSkeleton } from "@/components/ui/Skeleton";
import { InsightCard } from "@/components/ui/InsightCard";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { formatNumber } from "@/lib/utils/format";
import type { ArtistDetailResponse } from "@/lib/detail";

function ArtistDetailContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = decodeURIComponent(params.id as string);
  const region = useDashboardStore((s) => s.region);
  const name = searchParams.get("name") ?? "";

  const [data, setData] = useState<ArtistDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams({ region });
    if (name) q.set("name", name);

    fetch(`/api/artists/${encodeURIComponent(id)}?${q}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "불러오기 실패");
        setData(json);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "오류"))
      .finally(() => setLoading(false));
  }, [id, region, name]);

  if (loading) {
    return (
      <div className="p-6 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <TrackRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 text-center">
        <p className="text-danger">{error ?? "아티스트를 찾을 수 없습니다"}</p>
        <Link href="/dashboard/artists" className="mt-4 inline-block text-sm text-accent">
          아티스트 목록으로
        </Link>
      </div>
    );
  }

  const { artist, insight, topTracks, similarArtists } = data;

  return (
    <div className="space-y-6 p-6">
      <Link
        href="/dashboard/artists"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" />
        아티스트 목록으로
      </Link>

      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 glow-accent surface-neon">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative h-32 w-32 shrink-0">
            <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={artist.imageUrl}
                alt={artist.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap gap-2">
              {artist.genres.map((g) => (
                <Badge key={g} variant="accent">{g}</Badge>
              ))}
            </div>
            <h1 className="mt-3 text-2xl font-bold text-gradient">{artist.name}</h1>
            <div className="mt-2 flex items-center gap-2 text-success">
              <TrendingUp className="h-4 w-4" />
              <span className="font-bold">상승 지수 +{artist.velocity}%</span>
            </div>
            {artist.externalUrl && (
              <a
                href={artist.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block"
              >
                <Button variant="secondary" size="sm">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Apple Music에서 보기
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card padding="sm">
          <p className="text-[10px] text-muted">인기도</p>
          <p className="text-xl font-bold">{artist.popularity}/100</p>
        </Card>
        {artist.monthlyListeners !== undefined && (
          <Card padding="sm">
            <p className="text-[10px] text-muted">월간 청취자</p>
            <p className="text-xl font-bold">{formatNumber(artist.monthlyListeners)}</p>
          </Card>
        )}
        {artist.followers !== undefined && (
          <Card padding="sm">
            <p className="text-[10px] text-muted">팔로워</p>
            <p className="text-xl font-bold">{formatNumber(artist.followers)}</p>
          </Card>
        )}
        <Card padding="sm">
          <p className="text-[10px] text-muted">차트 수록곡</p>
          <p className="text-xl font-bold">{topTracks.length}곡</p>
        </Card>
      </div>

      <InsightCard
        title="아티스트 인사이트"
        summary={insight.summary}
        highlights={insight.highlights}
        badge={`+${artist.velocity}%`}
      />

      <Card>
        <CardHeader title="인기 트랙" description="차트 및 검색 기반" />
        <div className="divide-y divide-border-subtle">
          {topTracks.length > 0 ? (
            topTracks.map((t) => <TrackRow key={t.id} track={t} showRank={!!t.rank} />)
          ) : (
            <p className="py-8 text-center text-sm text-muted">수록곡 정보가 없습니다</p>
          )}
        </div>
      </Card>

      {similarArtists.length > 0 && (
        <Card>
          <CardHeader title="비슷한 아티스트" description="장르·상승세 기준" />
          <div className="grid gap-3 sm:grid-cols-2">
            {similarArtists.map((a) => (
              <Link
                key={a.id}
                href={artistDetailHref(a.id, a.name, region)}
                className="flex items-center gap-3 rounded-xl border border-border-subtle bg-card-hover p-3 transition-colors hover:border-accent/40"
              >
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image src={a.imageUrl} alt={a.name} fill className="object-cover" unoptimized />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{a.name}</p>
                  <p className="text-xs text-muted">{a.genres.join(" · ")}</p>
                </div>
                <span className="text-sm font-bold text-success">+{a.velocity}%</span>
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

export default function ArtistDetailPage() {
  return (
    <>
      <Header title="아티스트 분석" description="상승 지수 · 인기 트랙 · 인사이트" />
      <Suspense fallback={<div className="p-6"><TrackRowSkeleton /></div>}>
        <ArtistDetailContent />
      </Suspense>
    </>
  );
}
