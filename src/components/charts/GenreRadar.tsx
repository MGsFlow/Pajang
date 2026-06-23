"use client";

import type { GenreStat } from "@/types/music";
import { CHART_ACCENT, CHART_SECONDARY } from "@/lib/constants";
import { useUIStore } from "@/stores/useUIStore";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

interface GenreRadarProps {
  data: GenreStat[];
}

export function GenreRadar({ data }: GenreRadarProps) {
  const chartType = useUIStore((s) => s.chartType);
  const chartData = data.slice(0, 8).map((g) => ({
    genre: g.genre.length > 8 ? g.genre.slice(0, 8) + "…" : g.genre,
    count: g.count,
    energy: Math.round(g.avgEnergy * 100),
    valence: Math.round(g.avgValence * 100),
    color: g.color,
  }));

  if (chartData.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-muted">
        데이터 없음
      </div>
    );
  }

  const tooltipStyle = {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    fontSize: 12,
    color: "var(--foreground)",
  };

  if (chartType !== "radar") {
    return (
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData} margin={{ bottom: 8 }}>
          <XAxis dataKey="genre" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={56} />
          <YAxis tick={{ fontSize: 10 }} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={22}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={chartData}>
        <PolarGrid stroke="var(--border-subtle)" />
        <PolarAngleAxis dataKey="genre" tick={{ fill: "var(--muted)", fontSize: 11 }} />
        <Radar
          name="트랙 수"
          dataKey="count"
          stroke={CHART_ACCENT}
          fill={CHART_ACCENT}
          fillOpacity={0.3}
        />
        <Radar
          name="에너지"
          dataKey="energy"
          stroke={CHART_SECONDARY}
          fill={CHART_SECONDARY}
          fillOpacity={0.2}
        />
        <Tooltip contentStyle={tooltipStyle} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
