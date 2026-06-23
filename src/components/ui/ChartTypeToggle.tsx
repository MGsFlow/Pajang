"use client";

import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/stores/useUIStore";
import type { ChartType } from "@/stores/useUIStore";

const OPTIONS: { value: ChartType; label: string }[] = [
  { value: "radar", label: "레이더" },
  { value: "bar", label: "막대" },
  { value: "line", label: "라인" },
  { value: "area", label: "영역" },
];

interface ChartTypeToggleProps {
  className?: string;
  compact?: boolean;
}

export function ChartTypeToggle({ className, compact }: ChartTypeToggleProps) {
  const { chartType, setChartType } = useUIStore();

  if (compact) {
    return (
      <select
        value={chartType}
        onChange={(e) => setChartType(e.target.value as ChartType)}
        className={cn(
          "rounded-lg border border-border bg-card px-2 py-1 text-xs outline-none focus:border-accent",
          className
        )}
        aria-label="차트 유형"
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div
      className={cn(
        "flex gap-0.5 rounded-xl border border-border bg-card p-1",
        className
      )}
    >
      {OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setChartType(value)}
          className={cn(
            "rounded-lg px-2.5 py-1 text-[10px] font-medium transition-all",
            chartType === value
              ? "bg-accent text-white shadow-md shadow-accent/25"
              : "text-muted hover:text-foreground"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
