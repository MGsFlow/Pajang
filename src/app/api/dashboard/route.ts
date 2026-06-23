import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { getChartParams } from "@/lib/api/request-params";
import {
  getMockArtists,
  getMockDashboardStats,
  getMockGenreStats,
  getMockMoodDistribution,
  getMockPlatformComparison,
  getMockReleases,
  getMockTrendPoints,
} from "@/lib/mock-data";
import {
  buildReleasesFromTracks,
  buildRisingArtistsFromTracks,
  enrichArtistsWithImages,
  enrichReleasesWithImages,
} from "@/lib/enrichment";

export async function GET(request: NextRequest) {
  const { region, source } = getChartParams(request);

  try {
    const { tracks, source: dataMode } = await fetchTopTracks(region, 50, "hybrid", source);
    const genreStats = getMockGenreStats(tracks);
    const moodDistribution = getMockMoodDistribution(tracks);
    const stats = getMockDashboardStats(tracks);
    const platformComparison = getMockPlatformComparison();
    const trendPoints = getMockTrendPoints();

    let artists = buildRisingArtistsFromTracks(tracks);
    if (artists.length < 5) {
      artists = getMockArtists();
    }
    artists = await enrichArtistsWithImages(artists, region);

    let releases = buildReleasesFromTracks(tracks);
    if (releases.length < 4) {
      releases = getMockReleases();
    }
    releases = await enrichReleasesWithImages(releases, region);

    return NextResponse.json({
      tracks: tracks.slice(0, 20),
      artists: artists.slice(0, 5),
      genreStats,
      moodDistribution,
      stats,
      platformComparison,
      releases: releases.slice(0, 4),
      trendPoints,
      dataMode: dataMode,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
