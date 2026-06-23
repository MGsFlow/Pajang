import type { Region, MoodLabel } from "@/types/music";

export const APP_NAME = "PAJANG";
export const APP_NAME_KR = "파장";
export const APP_TAGLINE = "음악의 파동을 데이터로 읽다";
export const APP_SUBTITLE = "음악 데이터 분석";

export const REGIONS: { value: Region; label: string; flag: string }[] = [
  { value: "global", label: "글로벌", flag: "🌍" },
  { value: "kr", label: "한국", flag: "🇰🇷" },
  { value: "us", label: "미국", flag: "🇺🇸" },
  { value: "jp", label: "일본", flag: "🇯🇵" },
  { value: "uk", label: "영국", flag: "🇬🇧" },
];

export const MOOD_COLORS: Record<string, string> = {
  energetic: "#FF4D6D",
  chill: "#00F0FF",
  melancholic: "#B14AFF",
  uplifting: "#CCFF00",
  intense: "#FF6B35",
  dreamy: "#FF2D92",
};

export const MOOD_LABELS: Record<MoodLabel, string> = {
  energetic: "활기찬",
  chill: "차분한",
  melancholic: "서정적인",
  uplifting: "밝고 가벼운",
  intense: "강렬한",
  dreamy: "몽환적인",
};

export function formatMoodLabel(label: MoodLabel | string): string {
  return MOOD_LABELS[label as MoodLabel] ?? label;
}

export const GENRE_COLORS = [
  "#FF4D6D",
  "#00F0FF",
  "#CCFF00",
  "#B14AFF",
  "#FF2D92",
  "#FF6B35",
  "#3DFFB8",
  "#FFE566",
];

export const CHART_ACCENT = "#FF4D6D";
export const CHART_SECONDARY = "#00F0FF";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "오버뷰", icon: "LayoutDashboard" },
  { href: "/dashboard/charts", label: "인기 100", icon: "Trophy" },
  { href: "/dashboard/analytics", label: "심층 분석", icon: "BarChart3" },
  { href: "/dashboard/artists", label: "아티스트", icon: "Users" },
  { href: "/dashboard/discovery", label: "음악 탐색", icon: "Compass" },
  { href: "/dashboard/search", label: "검색", icon: "Search" },
] as const;

export const DATA_MODE_LABELS = {
  live: "실시간",
  mock: "샘플",
  hybrid: "혼합",
} as const;

export const RELEASE_TYPE_LABELS: Record<string, string> = {
  album: "앨범",
  single: "싱글",
  ep: "EP",
};

export const ITUNES_CHART_URLS: Record<Region, string> = {
  global: "https://rss.applemarketingtools.com/api/v2/us/music/most-played/100/songs.json",
  kr: "https://rss.applemarketingtools.com/api/v2/kr/music/most-played/100/songs.json",
  us: "https://rss.applemarketingtools.com/api/v2/us/music/most-played/100/songs.json",
  jp: "https://rss.applemarketingtools.com/api/v2/jp/music/most-played/100/songs.json",
  uk: "https://rss.applemarketingtools.com/api/v2/gb/music/most-played/100/songs.json",
};
