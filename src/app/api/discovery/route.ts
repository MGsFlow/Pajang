import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { getChartParams } from "@/lib/api/request-params";
import { getMockReleases } from "@/lib/mock-data";
import {
  buildReleasesFromTracks,
  enrichReleasesWithImages,
} from "@/lib/enrichment";

export async function GET(request: NextRequest) {
  const { region, source } = getChartParams(request);

  try {
    const { tracks } = await fetchTopTracks(region, 50, "hybrid", source);
    const shuffled = [...tracks].sort(() => Math.random() - 0.5);

    let releases = buildReleasesFromTracks(tracks);
    if (releases.length === 0) {
      releases = getMockReleases();
    }
    releases = await enrichReleasesWithImages(releases, region);

    return NextResponse.json({
      tracks: shuffled.slice(0, 12),
      releases,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
