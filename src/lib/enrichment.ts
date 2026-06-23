import type { Artist, Region, ReleaseItem, Track } from "@/types/music";
import { searchiTunesArtists } from "@/lib/api/itunes";

function primaryArtistName(artist: string): string {
  return artist.split(/,|&| feat\.| ft\./i)[0].trim();
}

function isPlaceholderUrl(url: string): boolean {
  return url.includes("placehold.co");
}

export function buildRisingArtistsFromTracks(tracks: Track[]): Artist[] {
  const byArtist = new Map<
    string,
    { track: Track; bestRank: number }
  >();

  for (const track of tracks) {
    const name = primaryArtistName(track.artist);
    const rank = track.rank ?? 999;
    const prev = byArtist.get(name);

    if (!prev || rank < prev.bestRank) {
      byArtist.set(name, { track, bestRank: rank });
    }
  }

  return Array.from(byArtist.entries())
    .sort((a, b) => a[1].bestRank - b[1].bestRank)
    .slice(0, 8)
    .map(([name, { track, bestRank }], i) => ({
      id: `artist-${name.replace(/\s+/g, "-").toLowerCase()}`,
      name,
      imageUrl: track.artworkUrl,
      genres: track.genre ? [track.genre] : ["Pop"],
      popularity: track.popularity ?? Math.max(60, 98 - bestRank),
      followers: Math.round((10 - i) * 1_200_000 + Math.random() * 500_000),
      monthlyListeners: Math.round((12 - i) * 1_800_000 + Math.random() * 800_000),
      velocity: Math.max(80, Math.round(360 - bestRank * 2.5 + (8 - i) * 5)),
      topTrack: track.title,
      source: track.source,
    }));
}

export function buildReleasesFromTracks(tracks: Track[]): ReleaseItem[] {
  const sorted = [...tracks]
    .filter((t) => t.releaseDate && t.artworkUrl)
    .sort(
      (a, b) =>
        new Date(b.releaseDate!).getTime() - new Date(a.releaseDate!).getTime()
    );

  const seen = new Set<string>();
  const releases: ReleaseItem[] = [];

  for (const track of sorted) {
    const albumTitle = track.album || track.title;
    const key = `${albumTitle.toLowerCase()}|${primaryArtistName(track.artist).toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const isSingle =
      albumTitle.toLowerCase() === track.title.toLowerCase() ||
      albumTitle.toLowerCase().includes("single");

    releases.push({
      id: `release-${releases.length}-${track.id}`,
      title: albumTitle,
      artist: primaryArtistName(track.artist),
      artworkUrl: track.artworkUrl,
      releaseDate: track.releaseDate!.split("T")[0],
      type: isSingle ? "single" : "album",
    });

    if (releases.length >= 8) break;
  }

  return releases;
}

export async function enrichArtistsWithImages(
  artists: Artist[],
  region: Region
): Promise<Artist[]> {
  return Promise.all(
    artists.map(async (artist) => {
      if (artist.imageUrl && !isPlaceholderUrl(artist.imageUrl)) {
        return artist;
      }

      try {
        const results = await searchiTunesArtists(artist.name, region, 1);
        const image = results[0]?.imageUrl;
        if (image && !isPlaceholderUrl(image)) {
          return { ...artist, imageUrl: image };
        }
      } catch {
        // 차트 커버로 폴백
      }

      return artist;
    })
  );
}

export async function enrichReleasesWithImages(
  releases: ReleaseItem[],
  region: Region
): Promise<ReleaseItem[]> {
  const { searchiTunesTracks } = await import("@/lib/api/itunes");

  return Promise.all(
    releases.map(async (release) => {
      if (release.artworkUrl && !isPlaceholderUrl(release.artworkUrl)) {
        return release;
      }

      try {
        const tracks = await searchiTunesTracks(
          `${release.artist} ${release.title}`,
          region,
          5
        );
        const match =
          tracks.find(
            (t) =>
              t.album.toLowerCase().includes(release.title.toLowerCase()) ||
              t.title.toLowerCase().includes(release.title.toLowerCase())
          ) ?? tracks[0];

        if (match?.artworkUrl && !isPlaceholderUrl(match.artworkUrl)) {
          return { ...release, artworkUrl: match.artworkUrl };
        }
      } catch {
        // 원본 유지
      }

      return release;
    })
  );
}
