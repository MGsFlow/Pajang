"use client";

import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/stores/useUIStore";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-card-hover",
        className
      )}
    />
  );
}

export function TrackRowSkeleton({ compact }: { compact?: boolean }) {
  const compactFromStore = useUIStore((s) => s.compactTrackList);
  const isCompact = compact ?? compactFromStore;

  if (isCompact) {
    return (
      <div className="flex items-center gap-2 py-1 px-2">
        <Skeleton className="h-3 w-4" />
        <Skeleton className="h-8 w-8 rounded-md" />
        <Skeleton className="h-3 flex-1" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 py-2.5 px-2">
      <Skeleton className="h-4 w-6" />
      <Skeleton className="h-10 w-10 rounded-lg" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="h-3 w-24" />
      </div>
      <Skeleton className="h-3 w-8" />
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="mt-3 h-8 w-16" />
      <Skeleton className="mt-2 h-3 w-28" />
    </div>
  );
}
