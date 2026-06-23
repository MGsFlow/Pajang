import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { getChartParams } from "@/lib/api/request-params";
import { getMockArtists } from "@/lib/mock-data";
import {
  buildRisingArtistsFromTracks,
  enrichArtistsWithImages,
} from "@/lib/enrichment";

export async function GET(request: NextRequest) {
  const { region, source } = getChartParams(request);

  try {
    const { tracks } = await fetchTopTracks(region, 50, "hybrid", source);

    let artists = buildRisingArtistsFromTracks(tracks);
    if (artists.length === 0) {
      artists = getMockArtists();
    }
    artists = await enrichArtistsWithImages(artists, region);

    return NextResponse.json({ artists });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
