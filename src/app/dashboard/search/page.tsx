"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, User, Music } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, CardHeader } from "@/components/ui/Card";
import { TrackRow } from "@/components/ui/TrackRow";
import { TrackRowSkeleton } from "@/components/ui/Skeleton";
import { SearchBar } from "@/components/ui/SearchBar";
import { Badge } from "@/components/ui/Badge";
import { DATA_MODE_LABELS } from "@/lib/constants";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { artistDetailHref } from "@/components/ui/TrackRow";
import type { Track } from "@/types/music";
import type { SearchArtistResult } from "@/lib/api/itunes";

interface SearchResponse {
  query: string;
  tracks: Track[];
  artists: SearchArtistResult[];
  source: "live" | "mock" | "hybrid";
}

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const region = useDashboardStore((s) => s.region);

  const [data, setData] = useState<SearchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!q.trim() || q.trim().length < 2) {
      setData(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    fetch(`/api/search?q=${encodeURIComponent(q)}&region=${region}&limit=50`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "검색 실패");
        setData(json);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "검색 실패"))
      .finally(() => setIsLoading(false));
  }, [q, region]);

  if (!q.trim()) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Search className="mb-4 h-12 w-12 text-muted" />
        <p className="text-lg font-semibold">검색어를 입력해주세요</p>
        <p className="mt-1 text-sm text-muted">
          상단 검색창에서 트랙이나 아티스트를 검색할 수 있습니다
        </p>
        <div className="mt-6 w-full max-w-sm">
          <SearchBar />
        </div>
      </div>
    );
  }

  if (q.trim().length < 2) {
    return (
      <p className="py-12 text-center text-sm text-muted">
        검색어는 2글자 이상 입력해주세요
      </p>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-lg font-bold">
          <span className="text-gradient">&apos;{q}&apos;</span> 검색 결과
        </h2>
        {data && (
          <>
            <Badge variant="accent">
              트랙 {data.tracks.length}개
            </Badge>
            <Badge variant="default">
              아티스트 {data.artists.length}명
            </Badge>
            <Badge variant={data.source === "live" ? "success" : "warning"}>
              {data.source === "live"
                ? "Apple Music"
                : data.source === "hybrid"
                  ? DATA_MODE_LABELS.hybrid
                  : DATA_MODE_LABELS.mock}
            </Badge>
          </>
        )}
      </div>

      {error && (
        <p className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      {isLoading && (
        <Card>
          {Array.from({ length: 8 }).map((_, i) => (
            <TrackRowSkeleton key={i} />
          ))}
        </Card>
      )}

      {!isLoading && data && (
        <>
          {data.artists.length > 0 && (
            <Card>
              <CardHeader title="아티스트" description={`${data.artists.length}명`} />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.artists.map((artist) => (
                  <Link
                    key={artist.id}
                    href={artistDetailHref(artist.id, artist.name, region)}
                    className="flex items-center gap-3 rounded-xl border border-border-subtle bg-card-hover p-3 transition-colors hover:border-accent/40"
                  >
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={artist.imageUrl}
                        alt={artist.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 font-medium">
                        <User className="h-3.5 w-3.5 text-accent" />
                        {artist.name}
                      </p>
                      {artist.genre && (
                        <p className="text-xs text-muted">{artist.genre}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          <Card>
            <CardHeader
              title="트랙"
              description={data.tracks.length > 0 ? `${data.tracks.length}곡` : "결과 없음"}
            />
            {data.tracks.length > 0 ? (
              <div className="divide-y divide-border-subtle">
                {data.tracks.map((track) => (
                  <TrackRow key={track.id} track={track} showRank={false} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center py-12 text-center">
                <Music className="mb-3 h-10 w-10 text-muted" />
                <p className="text-sm text-muted">트랙 결과가 없습니다</p>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <>
      <Header title="검색" description="트랙 · 아티스트 통합 검색" />
      <Suspense
        fallback={
          <div className="p-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <TrackRowSkeleton key={i} />
            ))}
          </div>
        }
      >
        <SearchResults />
      </Suspense>
    </>
  );
}
