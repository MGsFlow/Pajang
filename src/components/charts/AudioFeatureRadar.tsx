"use client";

import type { AudioFeatures } from "@/types/music";
import { CHART_ACCENT, CHART_SECONDARY } from "@/lib/constants";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const FEATURE_LABELS: Record<string, string> = {
  energy: "에너지",
  valence: "긍정도",
  danceability: "댄스",
  acousticness: "어쿠스틱",
  speechiness: "보컬",
  liveness: "라이브",
};

interface AudioFeatureRadarProps {
  trackFeatures: AudioFeatures;
  avgFeatures?: AudioFeatures;
}

export function AudioFeatureRadar({
  trackFeatures,
  avgFeatures,
}: AudioFeatureRadarProps) {
  const keys = ["energy", "valence", "danceability", "acousticness", "speechiness", "liveness"] as const;

  const chartData = keys.map((key) => ({
    feature: FEATURE_LABELS[key],
    track: Math.round(trackFeatures[key] * 100),
    average: avgFeatures ? Math.round(avgFeatures[key] * 100) : undefined,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={chartData}>
        <PolarGrid stroke="var(--border-subtle)" />
        <PolarAngleAxis dataKey="feature" tick={{ fill: "var(--muted)", fontSize: 11 }} />
        <Radar
          name="이 트랙"
          dataKey="track"
          stroke={CHART_ACCENT}
          fill={CHART_ACCENT}
          fillOpacity={0.35}
        />
        {avgFeatures && (
          <Radar
            name="차트 평균"
            dataKey="average"
            stroke={CHART_SECONDARY}
            fill={CHART_SECONDARY}
            fillOpacity={0.15}
          />
        )}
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
      </RadarChart>
    </ResponsiveContainer>
  );
}
