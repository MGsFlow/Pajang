"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { formatDuration } from "@/lib/utils/format";
import type { Track } from "@/types/music";
import { ExternalLink } from "lucide-react";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { useUIStore } from "@/stores/useUIStore";

interface TrackRowProps {
  track: Track;
  showRank?: boolean;
  /** undefined면 사이드바「컴팩트 목록」설정을 따름 */
  compact?: boolean;
  linkable?: boolean;
}

export function trackDetailHref(track: Track, region: string): string {
  const params = new URLSearchParams({ region });
  params.set("title", track.title);
  params.set("artist", track.artist);
  return `/dashboard/track/${encodeURIComponent(track.id)}?${params.toString()}`;
}

export function artistDetailHref(
  artistId: string,
  name: string,
  region: string
): string {
  const params = new URLSearchParams({ region, name });
  return `/dashboard/artist/${encodeURIComponent(artistId)}?${params.toString()}`;
}

export function TrackRow({
  track,
  showRank = true,
  compact,
  linkable = true,
}: TrackRowProps) {
  const router = useRouter();
  const region = useDashboardStore((s) => s.region);
  const compactFromStore = useUIStore((s) => s.compactTrackList);
  const isCompact = compact ?? compactFromStore;

  const goToDetail = () => {
    if (linkable) router.push(trackDetailHref(track, region));
  };

  return (
    <div
      role={linkable ? "link" : undefined}
      tabIndex={linkable ? 0 : undefined}
      onClick={linkable ? goToDetail : undefined}
      onKeyDown={
        linkable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goToDetail();
              }
            }
          : undefined
      }
      className={cn(
        "group flex items-center rounded-lg px-2 transition-colors hover:bg-card-hover",
        isCompact ? "gap-2 py-1" : "gap-3 py-2.5",
        linkable && "cursor-pointer"
      )}
    >
      {showRank && (
        <div
          className={cn(
            "flex shrink-0 items-center justify-center",
            isCompact ? "w-5" : "w-8"
          )}
        >
          {track.rankChange !== undefined && track.rankChange !== 0 ? (
            <span
              className={cn(
                "font-mono font-medium",
                isCompact ? "text-[10px]" : "text-xs",
                track.rankChange > 0 ? "text-success" : "text-danger"
              )}
            >
              {track.rankChange > 0 ? "▲" : "▼"}
              {Math.abs(track.rankChange)}
            </span>
          ) : (
            <span
              className={cn(
                "font-mono text-muted",
                isCompact ? "text-[10px]" : "text-sm"
              )}
            >
              {track.rank}
            </span>
          )}
        </div>
      )}

      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-card-hover",
          isCompact ? "h-8 w-8 rounded-md" : "h-10 w-10 rounded-lg"
        )}
      >
        <Image
          src={track.artworkUrl}
          alt={track.title}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      <div className="min-w-0 flex-1">
        {isCompact ? (
          <p
            className={cn(
              "truncate text-xs font-medium",
              linkable && "group-hover:text-accent"
            )}
          >
            <span>{track.title}</span>
            <span className="font-normal text-muted"> · {track.artist}</span>
          </p>
        ) : (
          <>
            <p
              className={cn(
                "truncate text-sm font-medium",
                linkable && "group-hover:text-accent"
              )}
            >
              {track.title}
            </p>
            <p className="truncate text-xs text-muted">
              {track.artist}
              {track.genre && <span className="text-border"> · </span>}
              {track.genre}
            </p>
          </>
        )}
      </div>

      {track.externalUrl && (
        <a
          href={track.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "rounded-lg text-muted opacity-0 transition-opacity hover:bg-card hover:text-foreground group-hover:opacity-100",
            isCompact ? "p-1" : "p-1.5"
          )}
          aria-label="Apple Music에서 열기"
        >
          <ExternalLink className={isCompact ? "h-3 w-3" : "h-3.5 w-3.5"} />
        </a>
      )}

      {track.durationMs && !isCompact && (
        <span className="text-xs text-muted tabular-nums">
          {formatDuration(track.durationMs)}
        </span>
      )}
    </div>
  );
}
