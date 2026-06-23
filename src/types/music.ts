export type Region = "global" | "kr" | "us" | "jp" | "uk";

export type DataSource = "spotify" | "apple" | "lastfm" | "aggregated";

export type MoodLabel =
  | "energetic"
  | "chill"
  | "melancholic"
  | "uplifting"
  | "intense"
  | "dreamy";

export interface AudioFeatures {
  energy: number;
  valence: number;
  danceability: number;
  tempo: number;
  acousticness: number;
  instrumentalness: number;
  speechiness: number;
  liveness: number;
}

export interface Track {
  id: string;
  rank?: number;
  title: string;
  artist: string;
  album: string;
  artworkUrl: string;
  previewUrl?: string;
  durationMs?: number;
  genre?: string;
  releaseDate?: string;
  popularity?: number;
  source: DataSource;
  audioFeatures?: AudioFeatures;
  externalUrl?: string;
  rankChange?: number;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genres: string[];
  popularity: number;
  followers?: number;
  monthlyListeners?: number;
  velocity: number;
  topTrack?: string;
  source: DataSource;
}

export interface GenreStat {
  genre: string;
  count: number;
  percentage: number;
  avgEnergy: number;
  avgValence: number;
  color: string;
}

export interface MoodDistribution {
  label: MoodLabel;
  count: number;
  percentage: number;
  color: string;
}

export interface RegionChartEntry {
  region: Region;
  regionLabel: string;
  tracks: Track[];
  updatedAt: string;
}

export interface PlatformComparison {
  platform: DataSource;
  platformLabel: string;
  topTrack: string;
  topArtist: string;
  overlapScore: number;
  uniqueTracks: number;
}

export interface ReleaseItem {
  id: string;
  title: string;
  artist: string;
  artworkUrl: string;
  releaseDate: string;
  type: "album" | "single" | "ep";
  label?: string;
}

export interface ListeningHeatmapCell {
  day: string;
  hour: number;
  value: number;
}

export interface DashboardStats {
  totalTracksAnalyzed: number;
  uniqueArtists: number;
  avgPopularity: number;
  dominantGenre: string;
  dominantMood: MoodLabel;
  chartFreshness: string;
}

export interface TrendPoint {
  date: string;
  value: number;
  label?: string;
}

export interface DecadeSnapshot {
  decade: string;
  topGenres: string[];
  avgTempo: number;
  avgEnergy: number;
  representativeArtists: string[];
}
