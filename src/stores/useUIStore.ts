import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "dark" | "light" | "system";
export type ChartType = "bar" | "line" | "radar" | "area";
export type AutoRefreshMinutes = 0 | 5 | 15;

interface UIState {
  sidebarCollapsed: boolean;
  theme: Theme;
  chartType: ChartType;
  compactTrackList: boolean;
  autoRefreshMinutes: AutoRefreshMinutes;

  toggleSidebar: () => void;
  setTheme: (theme: Theme) => void;
  setChartType: (type: ChartType) => void;
  setCompactTrackList: (compact: boolean) => void;
  setAutoRefreshMinutes: (minutes: AutoRefreshMinutes) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      theme: "light",
      chartType: "bar",
      compactTrackList: false,
      autoRefreshMinutes: 0,

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setTheme: (theme) => set({ theme }),
      setChartType: (chartType) => set({ chartType }),
      setCompactTrackList: (compactTrackList) => set({ compactTrackList }),
      setAutoRefreshMinutes: (autoRefreshMinutes) => set({ autoRefreshMinutes }),
    }),
    { name: "pajang-ui" }
  )
);
