import type { Track } from "@/types/music";
import { randomFeatures } from "@/lib/mock-data";

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getSpotifyToken(): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) return null;

  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
    },
    body: "grant_type=client_credentials",
  });

  if (!res.ok) return null;

  const data = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000 - 60_000,
  };
  return cachedToken.token;
}

interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string }[]; release_date: string };
  preview_url: string | null;
  duration_ms: number;
  popularity: number;
  external_urls: { spotify: string };
}

export async function fetchSpotifyTopTracks(limit = 50): Promise<Track[]> {
  const token = await getSpotifyToken();
  if (!token) throw new Error("Spotify credentials not configured");

  const playlistId = "37i9dQZEVXbMDoHDwVN2tF"; // Global Top 50
  const res = await fetch(
    `https://api.spotify.com/v1/playlists/${playlistId}/tracks?limit=${limit}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) throw new Error(`Spotify API error: ${res.status}`);

  const data = (await res.json()) as {
    items: { track: SpotifyTrack }[];
  };

  return data.items
    .filter((item) => item.track)
    .map((item, index) => {
      const t = item.track;
      return {
        id: `spotify-${t.id}`,
        rank: index + 1,
        title: t.name,
        artist: t.artists.map((a) => a.name).join(", "),
        album: t.album.name,
        artworkUrl: t.album.images[0]?.url ?? "",
        previewUrl: t.preview_url ?? undefined,
        durationMs: t.duration_ms,
        releaseDate: t.album.release_date,
        popularity: t.popularity,
        source: "spotify" as const,
        externalUrl: t.external_urls.spotify,
        audioFeatures: randomFeatures(index + 10),
      };
    });
}

export async function fetchSpotifyAudioFeatures(
  trackIds: string[]
): Promise<Record<string, ReturnType<typeof randomFeatures>>> {
  const token = await getSpotifyToken();
  if (!token || trackIds.length === 0) return {};

  const ids = trackIds.map((id) => id.replace("spotify-", "")).slice(0, 100);
  const res = await fetch(
    `https://api.spotify.com/v1/audio-features?ids=${ids.join(",")}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 86400 },
    }
  );

  if (!res.ok) return {};

  const data = (await res.json()) as {
    audio_features: ({
      energy: number;
      valence: number;
      danceability: number;
      tempo: number;
      acousticness: number;
      instrumentalness: number;
      speechiness: number;
      liveness: number;
    } | null)[];
  };

  const result: Record<string, ReturnType<typeof randomFeatures>> = {};
  data.audio_features.forEach((f, i) => {
    if (f) result[`spotify-${ids[i]}`] = f;
  });
  return result;
}
