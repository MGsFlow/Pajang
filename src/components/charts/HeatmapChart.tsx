"use client";

import type { ListeningHeatmapCell } from "@/types/music";
import { cn } from "@/lib/utils/cn";

interface HeatmapChartProps {
  data: ListeningHeatmapCell[];
}

export function HeatmapChart({ data }: HeatmapChartProps) {
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getValue = (day: string, hour: number) =>
    data.find((c) => c.day === day && c.hour === hour)?.value ?? 0;

  const maxValue = Math.max(...data.map((c) => c.value), 1);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="mb-2 grid grid-cols-[32px_repeat(24,1fr)] gap-0.5">
          <div />
          {hours.map((h) => (
            <div key={h} className="text-center text-[9px] text-muted">
              {h % 3 === 0 ? `${h}` : ""}
            </div>
          ))}
        </div>
        {days.map((day) => (
          <div key={day} className="mb-0.5 grid grid-cols-[32px_repeat(24,1fr)] gap-0.5">
            <div className="flex items-center text-[10px] text-muted">{day}</div>
            {hours.map((hour) => {
              const value = getValue(day, hour);
              const intensity = value / maxValue;
              return (
                <div
                  key={hour}
                  title={`${day} ${hour}시 — ${Math.round(value)}`}
                  className={cn(
                    "aspect-square rounded-sm transition-colors",
                    intensity > 0.7
                      ? "bg-accent"
                      : intensity > 0.4
                        ? "bg-accent/50"
                        : intensity > 0.2
                          ? "bg-accent/25"
                          : "bg-card-hover"
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] text-muted">
        시간대별 글로벌 스트리밍 활동 강도 (추정치)
      </p>
    </div>
  );
}
