import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Artist,
  DashboardStats,
  GenreStat,
  ListeningHeatmapCell,
  MoodDistribution,
  PlatformComparison,
  Region,
  ReleaseItem,
  Track,
  TrendPoint,
  DecadeSnapshot,
} from "@/types/music";
import type { DataSource } from "@/types/music";

interface DashboardState {
  region: Region;
  dataSource: DataSource | "all";
  isLoading: boolean;
  error: string | null;
  lastFetchedAt: string | null;
  dataMode: "live" | "mock";

  tracks: Track[];
  artists: Artist[];
  genreStats: GenreStat[];
  moodDistribution: MoodDistribution[];
  stats: DashboardStats | null;
  platformComparison: PlatformComparison[];
  releases: ReleaseItem[];
  heatmap: ListeningHeatmapCell[];
  trendPoints: TrendPoint[];
  decadeSnapshots: DecadeSnapshot[];

  setRegion: (region: Region) => void;
  setDataSource: (source: DataSource | "all") => void;
  fetchDashboard: () => Promise<void>;
  fetchCharts: () => Promise<void>;
  fetchArtists: () => Promise<void>;
  fetchAnalytics: () => Promise<void>;
  fetchDiscovery: () => Promise<void>;
  clearError: () => void;
}

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error ?? `API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

function apiQuery(get: () => DashboardState, extra?: Record<string, string>): string {
  const { region, dataSource } = get();
  const params = new URLSearchParams({ region, source: dataSource });
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      params.set(key, value);
    }
  }
  return params.toString();
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      region: "kr",
      dataSource: "all",
      isLoading: false,
      error: null,
      lastFetchedAt: null,
      dataMode: "mock",

      tracks: [],
      artists: [],
      genreStats: [],
      moodDistribution: [],
      stats: null,
      platformComparison: [],
      releases: [],
      heatmap: [],
      trendPoints: [],
      decadeSnapshots: [],

      setRegion: (region) => set({ region }),
      setDataSource: (dataSource) => set({ dataSource }),
      clearError: () => set({ error: null }),

      fetchDashboard: async () => {
        set({ isLoading: true, error: null });
        try {
          const data = await apiFetch<{
            tracks: Track[];
            artists: Artist[];
            genreStats: GenreStat[];
            moodDistribution: MoodDistribution[];
            stats: DashboardStats;
            platformComparison: PlatformComparison[];
            releases: ReleaseItem[];
            trendPoints: TrendPoint[];
            dataMode: "live" | "mock";
          }>(`/api/dashboard?${apiQuery(get)}`);

          set({
            tracks: data.tracks,
            artists: data.artists,
            genreStats: data.genreStats,
            moodDistribution: data.moodDistribution,
            stats: data.stats,
            platformComparison: data.platformComparison,
            releases: data.releases,
            trendPoints: data.trendPoints,
            dataMode: data.dataMode,
            lastFetchedAt: new Date().toISOString(),
            isLoading: false,
          });
        } catch (e) {
          set({
            error: e instanceof Error ? e.message : "데이터를 불러오지 못했습니다",
            isLoading: false,
          });
        }
      },

      fetchCharts: async () => {
        set({ isLoading: true, error: null });
        try {
          const data = await apiFetch<{
            tracks: Track[];
            dataMode: "live" | "mock";
          }>(`/api/charts?${apiQuery(get, { limit: "100" })}`);

          set({
            tracks: data.tracks,
            dataMode: data.dataMode,
            lastFetchedAt: new Date().toISOString(),
            isLoading: false,
          });
        } catch (e) {
          set({
            error: e instanceof Error ? e.message : "차트 데이터를 불러오지 못했습니다",
            isLoading: false,
          });
        }
      },

      fetchArtists: async () => {
        set({ isLoading: true, error: null });
        try {
          const data = await apiFetch<{ artists: Artist[] }>(
            `/api/artists?${apiQuery(get)}`
          );
          set({ artists: data.artists, isLoading: false });
        } catch (e) {
          set({
            error: e instanceof Error ? e.message : "아티스트 데이터를 불러오지 못했습니다",
            isLoading: false,
          });
        }
      },

      fetchAnalytics: async () => {
        set({ isLoading: true, error: null });
        try {
          const data = await apiFetch<{
            genreStats: GenreStat[];
            moodDistribution: MoodDistribution[];
            heatmap: ListeningHeatmapCell[];
            trendPoints: TrendPoint[];
            decadeSnapshots: DecadeSnapshot[];
            tracks: Track[];
          }>(`/api/analytics?${apiQuery(get)}`);

          set({
            genreStats: data.genreStats,
            moodDistribution: data.moodDistribution,
            heatmap: data.heatmap,
            trendPoints: data.trendPoints,
            decadeSnapshots: data.decadeSnapshots,
            tracks: data.tracks,
            isLoading: false,
          });
        } catch (e) {
          set({
            error: e instanceof Error ? e.message : "분석 데이터를 불러오지 못했습니다",
            isLoading: false,
          });
        }
      },

      fetchDiscovery: async () => {
        set({ isLoading: true, error: null });
        try {
          const data = await apiFetch<{ tracks: Track[]; releases: ReleaseItem[] }>(
            `/api/discovery?${apiQuery(get)}`
          );
          set({
            tracks: data.tracks,
            releases: data.releases,
            isLoading: false,
          });
        } catch (e) {
          set({
            error: e instanceof Error ? e.message : "디스커버리 데이터를 불러오지 못했습니다",
            isLoading: false,
          });
        }
      },
    }),
    {
      name: "pajang-dashboard",
      partialize: (state) => ({
        region: state.region,
        dataSource: state.dataSource,
      }),
    }
  )
);
