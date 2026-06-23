import type { Region, Track } from "@/types/music";
import { ITUNES_CHART_URLS } from "@/lib/constants";
import { randomFeatures } from "@/lib/mock-data";

const REGION_COUNTRY: Record<Region, string> = {
  global: "US",
  kr: "KR",
  us: "US",
  jp: "JP",
  uk: "GB",
};

interface iTunesFeedItem {
  id: string;
  name: string;
  artistName: string;
  artworkUrl100: string;
  releaseDate?: string;
  genres?: { name: string }[];
  url?: string;
}

interface iTunesFeedResponse {
  feed?: {
    results?: iTunesFeedItem[];
  };
}

interface iTunesSearchSong {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl?: string;
  trackTimeMillis?: number;
  primaryGenreName?: string;
  trackViewUrl?: string;
  releaseDate?: string;
}

interface iTunesSearchArtist {
  artistId: number;
  artistName: string;
  artworkUrl100?: string;
  primaryGenreName?: string;
  artistLinkUrl?: string;
}

interface iTunesSearchResponse {
  resultCount: number;
  results: (iTunesSearchSong | iTunesSearchArtist)[];
}

function mapSong(item: iTunesSearchSong, index: number): Track {
  return {
    id: `apple-search-${item.trackId}`,
    title: item.trackName,
    artist: item.artistName,
    album: item.collectionName,
    artworkUrl: (item.artworkUrl100 ?? "").replace("100x100", "200x200"),
    previewUrl: item.previewUrl,
    durationMs: item.trackTimeMillis,
    genre: item.primaryGenreName,
    releaseDate: item.releaseDate,
    source: "apple",
    externalUrl: item.trackViewUrl,
    popularity: Math.max(40, 95 - index * 2),
    audioFeatures: randomFeatures(item.trackId),
  };
}

export async function searchiTunesTracks(
  query: string,
  region: Region = "kr",
  limit = 20
): Promise<Track[]> {
  const country = REGION_COUNTRY[region];
  const params = new URLSearchParams({
    term: query,
    entity: "song",
    limit: String(limit),
    country,
  });

  const res = await fetch(`https://itunes.apple.com/search?${params}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`iTunes search failed: ${res.status}`);
  }

  const data = (await res.json()) as iTunesSearchResponse;
  return (data.results as iTunesSearchSong[])
    .filter((r) => r.trackName && r.artistName)
    .map(mapSong);
}

export interface SearchArtistResult {
  id: string;
  name: string;
  imageUrl: string;
  genre?: string;
  externalUrl?: string;
}

export async function searchiTunesArtists(
  query: string,
  region: Region = "kr",
  limit = 8
): Promise<SearchArtistResult[]> {
  const country = REGION_COUNTRY[region];
  const params = new URLSearchParams({
    term: query,
    entity: "musicArtist",
    limit: String(limit),
    country,
  });

  const res = await fetch(`https://itunes.apple.com/search?${params}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) return [];

  const data = (await res.json()) as iTunesSearchResponse;
  return (data.results as iTunesSearchArtist[])
    .filter((r) => r.artistName)
    .map((r) => ({
      id: `apple-artist-${r.artistId}`,
      name: r.artistName,
      imageUrl:
        r.artworkUrl100?.replace("100x100", "200x200") ??
        "https://placehold.co/200x200/1a1a2e/ff4d6d?text=♪",
      genre: r.primaryGenreName,
      externalUrl: r.artistLinkUrl,
    }));
}

export async function fetchAppleMusicChart(
  region: Region,
  limit = 100
): Promise<Track[]> {
  const url = ITUNES_CHART_URLS[region];
  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Apple Music chart fetch failed: ${res.status}`);
  }

  const data = (await res.json()) as iTunesFeedResponse;
  const items = data.feed?.results ?? [];

  return items.slice(0, limit).map((item, index) => ({
    id: `apple-${item.id}`,
    rank: index + 1,
    title: item.name,
    artist: item.artistName,
    album: item.name,
    artworkUrl: item.artworkUrl100.replace("100x100", "200x200"),
    genre: item.genres?.[0]?.name,
    releaseDate: item.releaseDate,
    source: "apple" as const,
    externalUrl: item.url,
    popularity: Math.max(50, 100 - index),
    audioFeatures: randomFeatures(index + 1),
    durationMs: 200000,
  }));
}
