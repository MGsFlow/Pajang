"use client";

import { cn } from "@/lib/utils/cn";
import { REGIONS } from "@/lib/constants";
import type { Region } from "@/types/music";
import { useDashboardStore } from "@/stores/useDashboardStore";

export function RegionSelect({ className }: { className?: string }) {
  const { region, setRegion } = useDashboardStore();

  return (
    <div className={cn("flex gap-1 rounded-xl border border-border bg-card p-1", className)}>
      {REGIONS.map((r) => (
        <button
          key={r.value}
          onClick={() => setRegion(r.value)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
            region === r.value
              ? "bg-gradient-to-r from-accent to-accent-tertiary text-white shadow-md shadow-accent/25"
              : "text-muted hover:text-accent"
          )}
        >
          <span className="mr-1">{r.flag}</span>
          {r.label}
        </button>
      ))}
    </div>
  );
}

export function RegionSelectCompact() {
  const { region, setRegion } = useDashboardStore();

  return (
    <select
      value={region}
      onChange={(e) => setRegion(e.target.value as Region)}
      className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_16px_var(--accent-glow)]"
    >
      {REGIONS.map((r) => (
        <option key={r.value} value={r.value}>
          {r.flag} {r.label}
        </option>
      ))}
    </select>
  );
}
