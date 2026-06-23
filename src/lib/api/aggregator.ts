import type { DataSource, Region, Track } from "@/types/music";
import { fetchAppleMusicChart } from "@/lib/api/itunes";
import { fetchLastFmTopTracks } from "@/lib/api/lastfm";
import { fetchSpotifyTopTracks } from "@/lib/api/spotify";
import { getMockTracks } from "@/lib/mock-data";

export type FetchStrategy = "live" | "mock" | "hybrid";
export type DataSourceFilter = DataSource | "all";

export function parseDataSourceFilter(value: string | null): DataSourceFilter {
  if (
    value === "spotify" ||
    value === "apple" ||
    value === "lastfm" ||
    value === "aggregated"
  ) {
    return value;
  }
  return "all";
}

async function fetchAggregatedTracks(
  region: Region,
  limit: number
): Promise<Track[]> {
  const fetchers: (() => Promise<Track[]>)[] = [
    () => fetchAppleMusicChart(region, limit),
  ];
  if (process.env.SPOTIFY_CLIENT_ID) {
    fetchers.unshift(() => fetchSpotifyTopTracks(limit));
  }
  if (process.env.LASTFM_API_KEY) {
    fetchers.push(() => fetchLastFmTopTracks(limit));
  }

  const batches = await Promise.allSettled(fetchers.map((f) => f()));
  const merged: Track[] = [];
  for (const result of batches) {
    if (result.status === "fulfilled") merged.push(...result.value);
  }
  return mergeAndRank(merged).slice(0, limit);
}

async function fetchBySource(
  source: DataSource,
  region: Region,
  limit: number
): Promise<Track[]> {
  switch (source) {
    case "apple":
      return fetchAppleMusicChart(region, limit);
    case "spotify":
      return fetchSpotifyTopTracks(limit);
    case "lastfm":
      return fetchLastFmTopTracks(limit);
    case "aggregated":
      return fetchAggregatedTracks(region, limit);
    default:
      return fetchAppleMusicChart(region, limit);
  }
}

export async function fetchTopTracks(
  region: Region = "global",
  limit = 50,
  strategy: FetchStrategy = "hybrid",
  dataSource: DataSourceFilter = "all"
): Promise<{ tracks: Track[]; source: "live" | "mock" }> {
  if (strategy === "mock") {
    return { tracks: getMockTracks(limit), source: "mock" };
  }

  if (dataSource === "all") {
    const fetchers: (() => Promise<Track[]>)[] = [
      () => fetchAppleMusicChart(region, limit),
    ];
    if (process.env.SPOTIFY_CLIENT_ID) {
      fetchers.unshift(() => fetchSpotifyTopTracks(limit));
    }
    if (process.env.LASTFM_API_KEY) {
      fetchers.push(() => fetchLastFmTopTracks(limit));
    }

    for (const fetcher of fetchers) {
      try {
        const tracks = await fetcher();
        if (tracks.length > 0) {
          return { tracks: tracks.slice(0, limit), source: "live" };
        }
      } catch {
        continue;
      }
    }
    return { tracks: getMockTracks(limit), source: "mock" };
  }

  try {
    const tracks = await fetchBySource(dataSource, region, limit);
    if (tracks.length > 0) {
      return { tracks: tracks.slice(0, limit), source: "live" };
    }
  } catch {
    // fallback below
  }

  return { tracks: getMockTracks(limit), source: "mock" };
}

export function deduplicateTracks(tracks: Track[]): Track[] {
  const seen = new Set<string>();
  return tracks.filter((t) => {
    const key = `${t.title.toLowerCase()}-${t.artist.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function mergeAndRank(tracks: Track[]): Track[] {
  const deduped = deduplicateTracks(tracks);
  return deduped
    .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    .map((t, i) => ({ ...t, rank: i + 1 }));
}
