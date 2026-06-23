import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { getChartParams } from "@/lib/api/request-params";
import {
  getMockDecadeSnapshots,
  getMockGenreStats,
  getMockHeatmap,
  getMockMoodDistribution,
  getMockTrendPoints,
} from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { region, source } = getChartParams(request);

  try {
    const { tracks } = await fetchTopTracks(region, 50, "hybrid", source);
    return NextResponse.json({
      tracks,
      genreStats: getMockGenreStats(tracks),
      moodDistribution: getMockMoodDistribution(tracks),
      heatmap: getMockHeatmap(),
      trendPoints: getMockTrendPoints(),
      decadeSnapshots: getMockDecadeSnapshots(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
