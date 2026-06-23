"use client";

import type { RankHistoryPoint } from "@/lib/detail";
import { CHART_ACCENT } from "@/lib/constants";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { format } from "date-fns";

interface RankHistoryChartProps {
  data: RankHistoryPoint[];
}

export function RankHistoryChart({ data }: RankHistoryChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    label: format(new Date(d.date), "M/d"),
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="label" tick={{ fontSize: 10 }} />
        <YAxis
          reversed
          domain={["dataMin - 2", "dataMax + 2"]}
          tick={{ fontSize: 10 }}
          label={{ value: "순위", angle: -90, position: "insideLeft", fontSize: 10 }}
        />
        <Tooltip
          formatter={(value) => [`${value}위`, "차트 순위"]}
          contentStyle={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            fontSize: 12,
            color: "var(--foreground)",
          }}
        />
        <Line
          type="monotone"
          dataKey="rank"
          stroke={CHART_ACCENT}
          strokeWidth={2}
          dot={{ fill: CHART_ACCENT, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
