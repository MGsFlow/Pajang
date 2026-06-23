import type {
  Artist,
  AudioFeatures,
  DashboardStats,
  DecadeSnapshot,
  GenreStat,
  ListeningHeatmapCell,
  MoodDistribution,
  MoodLabel,
  PlatformComparison,
  ReleaseItem,
  Track,
  TrendPoint,
} from "@/types/music";
import { GENRE_COLORS, MOOD_COLORS } from "@/lib/constants";

function randomFeatures(seed: number): AudioFeatures {
  const s = (n: number) => ((seed * n * 9301 + 49297) % 233280) / 233280;
  return {
    energy: 0.3 + s(1) * 0.7,
    valence: 0.2 + s(2) * 0.8,
    danceability: 0.25 + s(3) * 0.75,
    tempo: 80 + s(4) * 100,
    acousticness: s(5) * 0.9,
    instrumentalness: s(6) * 0.5,
    speechiness: s(7) * 0.4,
    liveness: s(8) * 0.5,
  };
}

function deriveMood(f: AudioFeatures): MoodLabel {
  if (f.energy > 0.75 && f.valence > 0.6) return "energetic";
  if (f.energy < 0.4 && f.valence > 0.5) return "chill";
  if (f.valence < 0.35) return "melancholic";
  if (f.valence > 0.7 && f.energy > 0.5) return "uplifting";
  if (f.energy > 0.8) return "intense";
  return "dreamy";
}

const MOCK_TRACKS_DATA: Omit<Track, "id" | "rank" | "audioFeatures">[] = [
  { title: "APT.", artist: "ROSÉ & Bruno Mars", album: "APT.", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8e/8f/8e/8e8f8e8e-8e8e-8e8e-8e8e-8e8e8e8e8e8e/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 98, source: "aggregated", releaseDate: "2024-10-18" },
  { title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a1/a1/a1/a1a1a1a1-a1a1-a1a1-a1a1-a1a1a1a1a1a1/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 96, source: "aggregated", releaseDate: "2024-08-16" },
  { title: "Birds of a Feather", artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b2/b2/b2/b2b2b2b2-b2b2-b2b2-b2b2-b2b2b2b2b2b2/artwork.jpg/200x200bb.jpg", genre: "Alternative", popularity: 94, source: "aggregated", releaseDate: "2024-05-17" },
  { title: "Espresso", artist: "Sabrina Carpenter", album: "Espresso", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c3/c3/c3/c3c3c3c3-c3c3-c3c3-c3c3-c3c3c3c3c3c3/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 93, source: "aggregated", releaseDate: "2024-04-11" },
  { title: "Lose Control", artist: "Teddy Swims", album: "I've Tried Everything But Therapy", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d4/d4/d4/d4d4d4d4-d4d4-d4d4-d4d4-d4d4d4d4d4d4/artwork.jpg/200x200bb.jpg", genre: "R&B/Soul", popularity: 91, source: "aggregated", releaseDate: "2023-09-15" },
  { title: "Beautiful Things", artist: "Benson Boone", album: "Fireworks & Rollerblades", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e5/e5/e5/e5e5e5e5-e5e5-e5e5-e5e5-e5e5e5e5e5e5/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 90, source: "aggregated", releaseDate: "2024-01-18" },
  { title: "That's So True", artist: "Gracie Abrams", album: "The Secret of Us", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f6/f6/f6/f6f6f6f6-f6f6-f6f6-f6f6-f6f6f6f6f6f6/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 88, source: "aggregated", releaseDate: "2024-06-07" },
  { title: "Good Luck, Babe!", artist: "Chappell Roan", album: "Good Luck, Babe!", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/g7/g7/g7/g7g7g7g7-g7g7-g7g7-g7g7-g7g7g7g7g7g7/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 87, source: "aggregated", releaseDate: "2024-04-05" },
  { title: "Who", artist: "Jimin", album: "MUSE", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/h8/h8/h8/h8h8h8h8-h8h8-h8h8-h8h8-h8h8h8h8h8h8/artwork.jpg/200x200bb.jpg", genre: "K-Pop", popularity: 95, source: "aggregated", releaseDate: "2024-07-19" },
  { title: "Supernova", artist: "aespa", album: "Armageddon", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/i9/i9/i9/i9i9i9i9-i9i9-i9i9-i9i9-i9i9i9i9i9i9/artwork.jpg/200x200bb.jpg", genre: "K-Pop", popularity: 92, source: "aggregated", releaseDate: "2024-05-27" },
  { title: "How Sweet", artist: "NewJeans", album: "How Sweet", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/j0/j0/j0/j0j0j0j0-j0j0-j0j0-j0j0-j0j0j0j0j0j0/artwork.jpg/200x200bb.jpg", genre: "K-Pop", popularity: 89, source: "aggregated", releaseDate: "2024-05-24" },
  { title: "HOT", artist: "LE SSERAFIM", album: "CRAZY", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/k1/k1/k1/k1k1k1k1-k1k1-k1k1-k1k1-k1k1k1k1k1k1/artwork.jpg/200x200bb.jpg", genre: "K-Pop", popularity: 86, source: "aggregated", releaseDate: "2024-08-30" },
  { title: "Taste", artist: "Sabrina Carpenter", album: "Short n' Sweet", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/l2/l2/l2/l2l2l2l2-l2l2-l2l2-l2l2-l2l2l2l2l2l2/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 85, source: "aggregated", releaseDate: "2024-08-23" },
  { title: "Messy", artist: "Lola Young", album: "Messy", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/m3/m3/m3/m3m3m3m3-m3m3-m3m3-m3m3-m3m3m3m3m3m3/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 84, source: "aggregated", releaseDate: "2024-03-19" },
  { title: "Stargazing", artist: "Myles Smith", album: "Stargazing", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/n4/n4/n4/n4n4n4n4-n4n4-n4n4-n4n4-n4n4n4n4n4n4/artwork.jpg/200x200bb.jpg", genre: "Folk", popularity: 83, source: "aggregated", releaseDate: "2024-05-10" },
  { title: "I Had Some Help", artist: "Post Malone ft. Morgan Wallen", album: "F-1 Trillion", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/o5/o5/o5/o5o5o5o5-o5o5-o5o5-o5o5-o5o5o5o5o5o5/artwork.jpg/200x200bb.jpg", genre: "Country", popularity: 82, source: "aggregated", releaseDate: "2024-05-10" },
  { title: "A Bar Song", artist: "Shaboozey", album: "Where I've Been", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/p6/p6/p6/p6p6p6p6-p6p6-p6p6-p6p6-p6p6p6p6p6p6/artwork.jpg/200x200bb.jpg", genre: "Country", popularity: 81, source: "aggregated", releaseDate: "2024-04-12" },
  { title: "Not Like Us", artist: "Kendrick Lamar", album: "Not Like Us", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/q7/q7/q7/q7q7q7q7-q7q7-q7q7-q7q7-q7q7q7q7q7q7/artwork.jpg/200x200bb.jpg", genre: "Hip-Hop", popularity: 80, source: "aggregated", releaseDate: "2024-05-04" },
  { title: "Saturn", artist: "SZA", album: "Saturn", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/r8/r8/r8/r8r8r8r8-r8r8-r8r8-r8r8-r8r8r8r8r8r8/artwork.jpg/200x200bb.jpg", genre: "R&B/Soul", popularity: 79, source: "aggregated", releaseDate: "2024-02-23" },
  { title: "Fortnight", artist: "Taylor Swift ft. Post Malone", album: "THE TORTURED POETS DEPARTMENT", artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/s9/s9/s9/s9s9s9s9-s9s9-s9s9-s9s9-s9s9s9s9s9s9/artwork.jpg/200x200bb.jpg", genre: "Pop", popularity: 78, source: "aggregated", releaseDate: "2024-04-19" },
];

const PLACEHOLDER_ART =
  "https://placehold.co/200x200/1a1a2e/8b5cf6?text=♪";

function findArtworkForArtist(artistName: string): string {
  const normalized = artistName.toLowerCase();
  const track = MOCK_TRACKS_DATA.find((t) => {
    const artists = t.artist.toLowerCase();
    return (
      artists.includes(normalized) ||
      normalized.includes(artists.split("&")[0].trim())
    );
  });
  return track?.artworkUrl ?? PLACEHOLDER_ART;
}

function findArtworkForRelease(title: string, artist: string): string {
  const track = MOCK_TRACKS_DATA.find(
    (t) =>
      t.title.toLowerCase() === title.toLowerCase() ||
      t.album.toLowerCase() === title.toLowerCase() ||
      t.artist.toLowerCase().includes(artist.toLowerCase())
  );
  return track?.artworkUrl ?? PLACEHOLDER_ART;
}

export function getMockTracks(limit = 20): Track[] {
  return MOCK_TRACKS_DATA.slice(0, limit).map((t, i) => ({
    ...t,
    id: `mock-track-${i}`,
    rank: i + 1,
    rankChange: Math.floor(Math.random() * 7) - 3,
    artworkUrl: t.artworkUrl || PLACEHOLDER_ART,
    audioFeatures: randomFeatures(i + 1),
    durationMs: 180000 + (i % 5) * 30000,
  }));
}

export function getMockArtists(): Artist[] {
  const names = [
    { name: "Chappell Roan", genres: ["Pop", "Indie"], velocity: 342 },
    { name: "Sabrina Carpenter", genres: ["Pop"], velocity: 287 },
    { name: "Teddy Swims", genres: ["R&B/Soul", "Pop"], velocity: 256 },
    { name: "Benson Boone", genres: ["Pop", "Rock"], velocity: 231 },
    { name: "Gracie Abrams", genres: ["Pop", "Indie"], velocity: 198 },
    { name: "aespa", genres: ["K-Pop"], velocity: 176 },
    { name: "NewJeans", genres: ["K-Pop", "R&B"], velocity: 165 },
    { name: "Billie Eilish", genres: ["Alternative", "Pop"], velocity: 154 },
  ];
  return names.map((a, i) => ({
    id: `mock-artist-${i}`,
    name: a.name,
    imageUrl: findArtworkForArtist(a.name),
    genres: a.genres,
    popularity: 95 - i * 3,
    followers: (10 - i) * 1_500_000,
    monthlyListeners: (12 - i) * 2_000_000,
    velocity: a.velocity,
    topTrack: MOCK_TRACKS_DATA[i]?.title,
    source: "aggregated" as const,
  }));
}

export function getMockGenreStats(tracks: Track[]): GenreStat[] {
  const map = new Map<string, { count: number; energy: number; valence: number }>();
  for (const t of tracks) {
    const genre = t.genre ?? "Other";
    const prev = map.get(genre) ?? { count: 0, energy: 0, valence: 0 };
    map.set(genre, {
      count: prev.count + 1,
      energy: prev.energy + (t.audioFeatures?.energy ?? 0.5),
      valence: prev.valence + (t.audioFeatures?.valence ?? 0.5),
    });
  }
  const total = tracks.length || 1;
  return Array.from(map.entries())
    .map(([genre, data], i) => ({
      genre,
      count: data.count,
      percentage: (data.count / total) * 100,
      avgEnergy: data.energy / data.count,
      avgValence: data.valence / data.count,
      color: GENRE_COLORS[i % GENRE_COLORS.length],
    }))
    .sort((a, b) => b.count - a.count);
}

export function getMockMoodDistribution(tracks: Track[]): MoodDistribution[] {
  const map = new Map<MoodLabel, number>();
  for (const t of tracks) {
    if (!t.audioFeatures) continue;
    const mood = deriveMood(t.audioFeatures);
    map.set(mood, (map.get(mood) ?? 0) + 1);
  }
  const total = Array.from(map.values()).reduce((a, b) => a + b, 0) || 1;
  return Array.from(map.entries()).map(([label, count]) => ({
    label,
    count,
    percentage: (count / total) * 100,
    color: MOOD_COLORS[label],
  }));
}

export function getMockDashboardStats(tracks: Track[]): DashboardStats {
  const genres = getMockGenreStats(tracks);
  const moods = getMockMoodDistribution(tracks);
  const artists = new Set(tracks.map((t) => t.artist));
  const avgPop =
    tracks.reduce((s, t) => s + (t.popularity ?? 0), 0) / (tracks.length || 1);
  return {
    totalTracksAnalyzed: tracks.length,
    uniqueArtists: artists.size,
    avgPopularity: Math.round(avgPop),
    dominantGenre: genres[0]?.genre ?? "Pop",
    dominantMood: moods[0]?.label ?? "energetic",
    chartFreshness: new Date().toISOString(),
  };
}

export function getMockPlatformComparison(): PlatformComparison[] {
  return [
    { platform: "spotify", platformLabel: "Spotify", topTrack: "Die With A Smile", topArtist: "Lady Gaga", overlapScore: 72, uniqueTracks: 28 },
    { platform: "apple", platformLabel: "Apple Music", topTrack: "APT.", topArtist: "ROSÉ", overlapScore: 68, uniqueTracks: 32 },
    { platform: "lastfm", platformLabel: "Last.fm", topTrack: "Birds of a Feather", topArtist: "Billie Eilish", overlapScore: 61, uniqueTracks: 39 },
  ];
}

export function getMockReleases(): ReleaseItem[] {
  const items = [
    { id: "r1", title: "MUSE", artist: "Jimin", releaseDate: "2024-07-19", type: "album" as const, label: "Big Hit" },
    { id: "r2", title: "Short n' Sweet", artist: "Sabrina Carpenter", releaseDate: "2024-08-23", type: "album" as const, label: "Island" },
    { id: "r3", title: "CRAZY", artist: "LE SSERAFIM", releaseDate: "2024-08-30", type: "ep" as const, label: "Source Music" },
    { id: "r4", title: "How Sweet", artist: "NewJeans", releaseDate: "2024-05-24", type: "single" as const, label: "ADOR" },
    { id: "r5", title: "Saturn", artist: "SZA", releaseDate: "2024-02-23", type: "single" as const, label: "Top Dawg" },
    { id: "r6", title: "Stargazing", artist: "Myles Smith", releaseDate: "2024-05-10", type: "single" as const, label: "SME" },
  ];
  return items.map((item) => ({
    ...item,
    artworkUrl: findArtworkForRelease(item.title, item.artist),
  }));
}

export function getMockHeatmap(): ListeningHeatmapCell[] {
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const cells: ListeningHeatmapCell[] = [];
  for (const day of days) {
    for (let hour = 0; hour < 24; hour++) {
      const isWeekend = day === "토" || day === "일";
      const isEvening = hour >= 18 && hour <= 23;
      const isMorning = hour >= 7 && hour <= 9;
      let value = 20 + Math.random() * 30;
      if (isEvening) value += 40;
      if (isWeekend && isEvening) value += 20;
      if (isMorning) value += 15;
      cells.push({ day, hour, value: Math.min(100, value) });
    }
  }
  return cells;
}

export function getMockTrendPoints(): TrendPoint[] {
  const points: TrendPoint[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    points.push({
      date: d.toISOString().split("T")[0],
      value: 60 + Math.sin(i / 3) * 15 + Math.random() * 10,
    });
  }
  return points;
}

export function getMockDecadeSnapshots(): DecadeSnapshot[] {
  return [
    { decade: "2020s", topGenres: ["Pop", "K-Pop", "Hip-Hop"], avgTempo: 118, avgEnergy: 0.68, representativeArtists: ["Taylor Swift", "BTS", "Drake"] },
    { decade: "2010s", topGenres: ["EDM", "Pop", "Hip-Hop"], avgTempo: 122, avgEnergy: 0.72, representativeArtists: ["Adele", "Ed Sheeran", "The Weeknd"] },
    { decade: "2000s", topGenres: ["R&B", "Pop", "Rock"], avgTempo: 108, avgEnergy: 0.65, representativeArtists: ["Beyoncé", "Coldplay", "Usher"] },
    { decade: "1990s", topGenres: ["Grunge", "Hip-Hop", "Pop"], avgTempo: 102, avgEnergy: 0.58, representativeArtists: ["Nirvana", "Mariah Carey", "Tupac"] },
  ];
}

export { deriveMood, randomFeatures };
