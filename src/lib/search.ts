import type { Region, Track } from "@/types/music";
import {
  searchiTunesArtists,
  searchiTunesTracks,
  type SearchArtistResult,
} from "@/lib/api/itunes";
import { getMockArtists, getMockTracks } from "@/lib/mock-data";

export interface SearchResponse {
  query: string;
  tracks: Track[];
  artists: SearchArtistResult[];
  source: "live" | "mock" | "hybrid";
}

function normalize(s: string): string {
  return s.toLowerCase().trim();
}

function matchesQuery(text: string, query: string): boolean {
  return normalize(text).includes(normalize(query));
}

function searchMockTracks(query: string, limit: number): Track[] {
  return getMockTracks(50).filter(
    (t) => matchesQuery(t.title, query) || matchesQuery(t.artist, query)
  ).slice(0, limit);
}

function searchMockArtists(query: string, limit: number): SearchArtistResult[] {
  return getMockArtists()
    .filter((a) => matchesQuery(a.name, query))
    .slice(0, limit)
    .map((a) => ({
      id: a.id,
      name: a.name,
      imageUrl: a.imageUrl,
      genre: a.genres[0],
    }));
}

function dedupeTracks(tracks: Track[]): Track[] {
  const seen = new Set<string>();
  return tracks.filter((t) => {
    const key = `${normalize(t.title)}|${normalize(t.artist)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function dedupeArtists(artists: SearchArtistResult[]): SearchArtistResult[] {
  const seen = new Set<string>();
  return artists.filter((a) => {
    const key = normalize(a.name);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function searchMusic(
  query: string,
  region: Region = "kr",
  limit = 20
): Promise<SearchResponse> {
  const trimmed = query.trim();
  if (trimmed.length < 1) {
    return { query: trimmed, tracks: [], artists: [], source: "mock" };
  }

  let liveTracks: Track[] = [];
  let liveArtists: SearchArtistResult[] = [];
  let liveOk = false;

  try {
    const [tracks, artists] = await Promise.all([
      searchiTunesTracks(trimmed, region, limit),
      searchiTunesArtists(trimmed, region, 8),
    ]);
    liveTracks = tracks;
    liveArtists = artists;
    liveOk = tracks.length > 0 || artists.length > 0;
  } catch {
    liveOk = false;
  }

  const mockTracks = searchMockTracks(trimmed, limit);
  const mockArtists = searchMockArtists(trimmed, 8);

  const tracks = dedupeTracks([...liveTracks, ...mockTracks]).slice(0, limit);
  const artists = dedupeArtists([...liveArtists, ...mockArtists]).slice(0, 8);

  const source: SearchResponse["source"] = liveOk
    ? mockTracks.length > 0 || mockArtists.length > 0
      ? "hybrid"
      : "live"
    : "mock";

  return { query: trimmed, tracks, artists, source };
}
