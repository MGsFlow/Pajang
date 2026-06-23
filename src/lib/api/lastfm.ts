import type { Track } from "@/types/music";
import { randomFeatures } from "@/lib/mock-data";

interface LastFmTrack {
  name: string;
  playcount: string;
  listeners: string;
  artist: { name: string; mbid?: string };
  image: { "#text": string; size: string }[];
  url: string;
  "@attr"?: { rank: string };
}

export async function fetchLastFmTopTracks(limit = 50): Promise<Track[]> {
  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) throw new Error("Last.fm API key not configured");

  const params = new URLSearchParams({
    method: "chart.gettoptracks",
    api_key: apiKey,
    format: "json",
    limit: String(limit),
  });

  const res = await fetch(`https://ws.audioscrobbler.com/2.0/?${params}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`Last.fm API error: ${res.status}`);

  const data = (await res.json()) as {
    tracks?: { track: LastFmTrack[] };
  };

  const tracks = data.tracks?.track ?? [];
  return tracks.map((t, index) => {
    const images = t.image ?? [];
    const artwork =
      images.find((i) => i.size === "extralarge")?.["#text"] ||
      images.find((i) => i.size === "large")?.["#text"] ||
      "";

    return {
      id: `lastfm-${t.artist.name}-${t.name}`.replace(/\s+/g, "-").toLowerCase(),
      rank: Number(t["@attr"]?.rank ?? index + 1),
      title: t.name,
      artist: t.artist.name,
      album: t.name,
      artworkUrl: artwork || "https://placehold.co/200x200/1a1a2e/8b5cf6?text=♪",
      source: "lastfm" as const,
      externalUrl: t.url,
      popularity: Math.min(100, Math.floor(Number(t.listeners) / 10000)),
      audioFeatures: randomFeatures(index + 20),
    };
  });
}
