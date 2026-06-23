import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { searchiTunesTracks } from "@/lib/api/itunes";
import {
  averageAudioFeatures,
  buildRankHistory,
  buildTrackInsight,
  findSimilarTracks,
} from "@/lib/detail";
import { getMockTracks } from "@/lib/mock-data";
import type { Region, Track } from "@/types/music";

async function resolveTrack(
  id: string,
  region: Region,
  title?: string,
  artist?: string
): Promise<Track | null> {
  const { tracks } = await fetchTopTracks(region, 100);
  const fromChart = tracks.find((t) => t.id === id);
  if (fromChart) return fromChart;

  const mock = getMockTracks(50).find((t) => t.id === id);
  if (mock) return mock;

  if (title && artist) {
    const results = await searchiTunesTracks(`${artist} ${title}`, region, 5);
    const match =
      results.find(
        (t) =>
          t.title.toLowerCase() === title.toLowerCase() ||
          t.title.toLowerCase().includes(title.toLowerCase())
      ) ?? results[0];
    if (match) return { ...match, id };
  }

  return null;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const region = (request.nextUrl.searchParams.get("region") ?? "kr") as Region;
  const title = request.nextUrl.searchParams.get("title") ?? undefined;
  const artist = request.nextUrl.searchParams.get("artist") ?? undefined;

  try {
    const { tracks: chartTracks } = await fetchTopTracks(region, 100);
    const track = await resolveTrack(decodedId, region, title, artist);

    if (!track) {
      return NextResponse.json({ error: "트랙을 찾을 수 없습니다" }, { status: 404 });
    }

    const rank = track.rank ?? chartTracks.findIndex((t) => t.id === track.id) + 1;
    const enrichedTrack = { ...track, rank: rank || track.rank };

    const insight = buildTrackInsight(enrichedTrack);
    const rankHistory = buildRankHistory(enrichedTrack.rank ?? 50);
    const similarTracks = findSimilarTracks(enrichedTrack, chartTracks, 6);
    const chartAvgFeatures = averageAudioFeatures(chartTracks);

    return NextResponse.json({
      track: enrichedTrack,
      insight,
      rankHistory,
      similarTracks,
      chartAvgFeatures,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "트랙 정보를 불러오지 못했습니다" },
      { status: 500 }
    );
  }
}
