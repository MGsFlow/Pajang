"use client";

import type { DecadeSnapshot } from "@/types/music";
import { cn } from "@/lib/utils/cn";

interface DecadeTimelineProps {
  data: DecadeSnapshot[];
}

export function DecadeTimeline({ data }: DecadeTimelineProps) {
  return (
    <div className="space-y-4">
      {data.map((decade, i) => (
        <div
          key={decade.decade}
          className={cn(
            "relative rounded-xl border border-border bg-card-hover p-4",
            i === 0 && "border-accent/30 glow-accent"
          )}
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold">{decade.decade}</h4>
            {i === 0 && (
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">
                현재
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <p className="text-[10px] text-muted">평균 BPM</p>
              <p className="text-lg font-semibold">{decade.avgTempo}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">평균 에너지</p>
              <p className="text-lg font-semibold">
                {Math.round(decade.avgEnergy * 100)}%
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted">주요 장르</p>
              <p className="text-xs font-medium">{decade.topGenres.join(", ")}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">대표 아티스트</p>
              <p className="text-xs font-medium">
                {decade.representativeArtists.join(", ")}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
