"use client";

import type { PlatformComparison } from "@/types/music";
import { CHART_ACCENT, CHART_SECONDARY } from "@/lib/constants";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

interface PlatformCompareChartProps {
  data: PlatformComparison[];
}

export function PlatformCompareChart({ data }: PlatformCompareChartProps) {
  const chartData = data.map((d) => ({
    name: d.platformLabel,
    overlap: d.overlapScore,
    unique: d.uniqueTracks,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={chartData}>
        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip
          contentStyle={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            fontSize: 12,
            color: "var(--foreground)",
          }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="overlap" name="차트 겹침률" fill={CHART_ACCENT} radius={[6, 6, 0, 0]} />
        <Bar dataKey="unique" name="고유 트랙" fill={CHART_SECONDARY} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
