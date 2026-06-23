"use client";

import { cn } from "@/lib/utils/cn";
import { useDashboardStore } from "@/stores/useDashboardStore";
import type { DataSource } from "@/types/music";

const SOURCES: { value: DataSource | "all"; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "apple", label: "Apple" },
  { value: "spotify", label: "Spotify" },
  { value: "lastfm", label: "Last.fm" },
  { value: "aggregated", label: "통합" },
];

export function DataSourceSelect({ className }: { className?: string }) {
  const { dataSource, setDataSource } = useDashboardStore();

  return (
    <select
      value={dataSource}
      onChange={(e) => setDataSource(e.target.value as DataSource | "all")}
      className={cn(
        "rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_16px_var(--accent-glow)]",
        className
      )}
      aria-label="데이터 소스 선택"
    >
      {SOURCES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
}

export function DataSourceSelectInline({ className }: { className?: string }) {
  const { dataSource, setDataSource } = useDashboardStore();

  return (
    <div
      className={cn(
        "flex flex-wrap gap-1 rounded-xl border border-border bg-card p-1",
        className
      )}
    >
      {SOURCES.map((s) => (
        <button
          key={s.value}
          type="button"
          onClick={() => setDataSource(s.value)}
          className={cn(
            "rounded-lg px-2.5 py-1 text-[10px] font-medium transition-all",
            dataSource === s.value
              ? "bg-accent/15 text-accent"
              : "text-muted hover:text-foreground"
          )}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
