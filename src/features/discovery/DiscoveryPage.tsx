"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Card, CardHeader } from "@/components/ui/Card";
import { TrackRow } from "@/components/ui/TrackRow";
import { Badge } from "@/components/ui/Badge";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { formatDate } from "@/lib/utils/format";
import { RELEASE_TYPE_LABELS } from "@/lib/constants";
import { Compass, Sparkles } from "lucide-react";

export function DiscoveryPage() {
  const { tracks, releases, fetchDiscovery, region, dataSource } = useDashboardStore();

  useEffect(() => {
    fetchDiscovery();
  }, [fetchDiscovery, region, dataSource]);

  return (
    <div className="space-y-6 p-6">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 surface-neon glow-border">
        <div className="relative z-10">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-bold text-gradient">음악 탐색</h2>
          </div>
          <p className="mt-1 max-w-xl text-sm text-muted">
            차트 트렌드, 오디오 특성, 장르 다양성을 기반으로
            숨겨진 보석 같은 트랙을 추천합니다.
          </p>
        </div>
        <Sparkles className="absolute -right-4 -top-4 h-24 w-24 text-accent/10" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="🎯 나를 위한 추천"
            description="트렌드 기반 맞춤 추천"
          />
          <div className="divide-y divide-border-subtle">
            {tracks.slice(0, 6).map((track) => (
              <TrackRow key={track.id} track={track} showRank={false} />
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="💿 이번 주 신곡" description="새로 나온 앨범과 싱글" />
          <div className="space-y-4">
            {releases.map((release) => (
              <div
                key={release.id}
                className="flex items-center gap-4 rounded-xl border border-border-subtle bg-card-hover p-3 transition-colors hover:border-accent/30"
              >
                <div className="relative h-14 w-14 overflow-hidden rounded-xl">
                  <Image
                    src={release.artworkUrl}
                    alt={release.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{release.title}</p>
                  <p className="text-sm text-muted">{release.artist}</p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    {formatDate(release.releaseDate)}
                    {release.label && ` · ${release.label}`}
                  </p>
                </div>
                <Badge variant="accent">{RELEASE_TYPE_LABELS[release.type] ?? release.type}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="🧬 장르 다양성 지수"
          description="차트의 장르 편중도와 다양성"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "다양성 지수", value: "72/100", desc: "장르 구성이 고르게 분포" },
            { label: "신인 비율", value: "34%", desc: "차트 내 신규 아티스트 비중" },
            { label: "글로벌 비율", value: "28%", desc: "다국적 아티스트 비중" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border-subtle bg-card-hover p-4 text-center"
            >
              <p className="text-[10px] text-muted">{item.label}</p>
              <p className="mt-1 text-2xl font-bold text-gradient">{item.value}</p>
              <p className="mt-1 text-[10px] text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
