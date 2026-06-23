"use client";

import type { MoodDistribution } from "@/types/music";
import { MOOD_LABELS } from "@/lib/constants";
import { useUIStore } from "@/stores/useUIStore";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";

interface MoodSpectrumProps {
  data: MoodDistribution[];
}

export function MoodSpectrum({ data }: MoodSpectrumProps) {
  const chartType = useUIStore((s) => s.chartType);
  const chartData = data.map((d) => ({
    ...d,
    label: MOOD_LABELS[d.label] ?? d.label,
  }));

  const tooltipStyle = {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    fontSize: 12,
    color: "var(--foreground)",
  };

  if (chartType === "area" || chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={chartData} layout="vertical" margin={{ left: 8 }}>
          <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
          <YAxis type="category" dataKey="label" width={100} tick={{ fontSize: 11 }} />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(1)}%`, "비율"]}
            contentStyle={tooltipStyle}
          />
          <Area
            type="monotone"
            dataKey="percentage"
            stroke="var(--accent)"
            fill="var(--accent)"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} layout="vertical" margin={{ left: 8 }}>
        <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
        <YAxis type="category" dataKey="label" width={100} tick={{ fontSize: 11 }} />
        <Tooltip
          formatter={(value) => [`${Number(value).toFixed(1)}%`, "비율"]}
          contentStyle={tooltipStyle}
        />
        <Bar dataKey="percentage" radius={[0, 6, 6, 0]} barSize={18}>
          {chartData.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
