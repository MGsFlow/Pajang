import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { getChartParams } from "@/lib/api/request-params";

export async function GET(request: NextRequest) {
  const { region, source } = getChartParams(request);
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 100);

  try {
    const { tracks, source: dataMode } = await fetchTopTracks(region, limit, "hybrid", source);
    return NextResponse.json({ tracks, dataMode });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
