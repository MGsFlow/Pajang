import { NextRequest, NextResponse } from "next/server";
import { fetchTopTracks } from "@/lib/api/aggregator";
import { searchiTunesArtists } from "@/lib/api/itunes";
import {
  buildRisingArtistsFromTracks,
} from "@/lib/enrichment";
import { buildArtistInsight } from "@/lib/detail";
import { getMockArtists } from "@/lib/mock-data";
import type { Region, Track } from "@/types/music";

function primaryArtistName(artist: string): string {
  return artist.split(/,|&| feat\.| ft\./i)[0].trim();
}

function matchArtistTracks(tracks: Track[], name: string): Track[] {
  const normalized = name.toLowerCase();
  return tracks.filter((t) =>
    primaryArtistName(t.artist).toLowerCase().includes(normalized) ||
    normalized.includes(primaryArtistName(t.artist).toLowerCase())
  );
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const region = (request.nextUrl.searchParams.get("region") ?? "kr") as Region;
  const name = request.nextUrl.searchParams.get("name") ?? undefined;

  try {
    const { tracks } = await fetchTopTracks(region, 100);
    const rising = buildRisingArtistsFromTracks(tracks);
    const mockArtists = getMockArtists();

    let profile =
      rising.find((a) => a.id === decodedId) ??
      mockArtists.find((a) => a.id === decodedId);

    const artistName =
      name ??
      profile?.name ??
      decodedId.replace(/^artist-/, "").replace(/-/g, " ");

    if (!profile && artistName) {
      const matched = rising.find(
        (a) => a.name.toLowerCase() === artistName.toLowerCase()
      );
      if (matched) profile = matched;
    }

    let topTracks = matchArtistTracks(tracks, artistName);
    if (topTracks.length === 0 && artistName) {
      const { searchiTunesTracks } = await import("@/lib/api/itunes");
      topTracks = await searchiTunesTracks(artistName, region, 10);
    }

    let imageUrl = profile?.imageUrl ?? topTracks[0]?.artworkUrl ?? "";
    let externalUrl: string | undefined;
    let genres = profile?.genres ?? [];

    try {
      const itunesArtists = await searchiTunesArtists(artistName, region, 1);
      if (itunesArtists[0]) {
        if (itunesArtists[0].imageUrl && !itunesArtists[0].imageUrl.includes("placehold")) {
          imageUrl = itunesArtists[0].imageUrl;
        }
        externalUrl = itunesArtists[0].externalUrl;
        if (itunesArtists[0].genre && genres.length === 0) {
          genres = [itunesArtists[0].genre];
        }
      }
    } catch {
      // ignore
    }

    if (!genres.length && topTracks[0]?.genre) {
      genres = [topTracks[0].genre];
    }

    const velocity = profile?.velocity ?? Math.max(80, 200 - (topTracks[0]?.rank ?? 20) * 3);
    const popularity = profile?.popularity ?? topTracks[0]?.popularity ?? 70;

    const artist = {
      id: decodedId,
      name: artistName,
      imageUrl,
      genres: genres.length ? genres : ["Pop"],
      popularity,
      followers: profile?.followers,
      monthlyListeners: profile?.monthlyListeners,
      velocity,
      source: topTracks[0]?.source ?? ("aggregated" as const),
      externalUrl,
    };

    const insight = buildArtistInsight(artistName, topTracks, velocity);

    const similarArtists = rising
      .filter((a) => a.id !== decodedId && a.name !== artistName)
      .filter((a) => a.genres.some((g) => genres.includes(g)))
      .slice(0, 4)
      .map((a) => ({
        id: a.id,
        name: a.name,
        imageUrl: a.imageUrl,
        genres: a.genres,
        velocity: a.velocity,
      }));

    return NextResponse.json({
      artist,
      insight,
      topTracks: topTracks.slice(0, 10),
      similarArtists,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "아티스트 정보를 불러오지 못했습니다" },
      { status: 500 }
    );
  }
}
