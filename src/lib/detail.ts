import type { AudioFeatures, MoodLabel, Track } from "@/types/music";
import { deriveMood } from "@/lib/mock-data";
import { formatMoodLabel } from "@/lib/constants";

export interface TrackInsight {
  summary: string;
  highlights: string[];
  mood: MoodLabel;
  moodLabel: string;
}

export interface RankHistoryPoint {
  date: string;
  rank: number;
}

export interface TrackDetailResponse {
  track: Track;
  insight: TrackInsight;
  rankHistory: RankHistoryPoint[];
  similarTracks: Track[];
  chartAvgFeatures: AudioFeatures;
}

export interface ArtistInsight {
  summary: string;
  highlights: string[];
}

export interface ArtistDetailResponse {
  artist: {
    id: string;
    name: string;
    imageUrl: string;
    genres: string[];
    popularity: number;
    followers?: number;
    monthlyListeners?: number;
    velocity: number;
    source: Track["source"];
    externalUrl?: string;
  };
  insight: ArtistInsight;
  topTracks: Track[];
  similarArtists: {
    id: string;
    name: string;
    imageUrl: string;
    genres: string[];
    velocity: number;
  }[];
}

export function buildTrackInsight(track: Track): TrackInsight {
  const f = track.audioFeatures;
  const mood = f ? deriveMood(f) : "energetic";
  const moodLabel = formatMoodLabel(mood);
  const highlights: string[] = [];

  if (track.rank) {
    highlights.push(`현재 차트 ${track.rank}위`);
  }
  if (track.rankChange && track.rankChange > 0) {
    highlights.push(`지난 주 대비 ${track.rankChange}계단 상승`);
  } else if (track.rankChange && track.rankChange < 0) {
    highlights.push(`지난 주 대비 ${Math.abs(track.rankChange)}계단 하락`);
  }
  if (f) {
    if (f.energy > 0.7) highlights.push("에너지가 높은 편");
    if (f.energy < 0.4) highlights.push("잔잔하고 차분한 곡");
    if (f.danceability > 0.7) highlights.push("댄스·플레이리스트에 적합");
    if (f.valence > 0.7) highlights.push("밝고 긍정적인 분위기");
    if (f.valence < 0.35) highlights.push("감성적이고 서정적인 톤");
    if (f.tempo > 120) highlights.push(`빠른 템포 (${Math.round(f.tempo)} BPM)`);
    if (f.tempo < 95) highlights.push(`느린 템포 (${Math.round(f.tempo)} BPM)`);
  }
  if (track.genre) highlights.push(`${track.genre} 장르`);

  const summary = f
    ? `이 트랙은 '${moodLabel}' 감성에 가깝습니다. 에너지 ${Math.round(f.energy * 100)}%, 긍정도 ${Math.round(f.valence * 100)}%, 댄스 적합도 ${Math.round(f.danceability * 100)}%로 차트 평균과 비교해 독자적인 색깔을 보여줍니다.`
    : `차트에서 주목받는 트랙입니다. ${track.genre ?? "다양한"} 장르의 리스너층에서 인기를 얻고 있습니다.`;

  return {
    summary,
    highlights: highlights.slice(0, 5),
    mood,
    moodLabel,
  };
}

export function buildRankHistory(currentRank: number): RankHistoryPoint[] {
  const points: RankHistoryPoint[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const variance = Math.floor(Math.random() * 5) - 2;
    points.push({
      date: d.toISOString().split("T")[0],
      rank: Math.max(1, currentRank + variance + (i > 3 ? 2 : 0)),
    });
  }
  points[points.length - 1].rank = currentRank;
  return points;
}

export function averageAudioFeatures(tracks: Track[]): AudioFeatures {
  const withFeatures = tracks.filter((t) => t.audioFeatures);
  if (withFeatures.length === 0) {
    return {
      energy: 0.6,
      valence: 0.55,
      danceability: 0.6,
      tempo: 110,
      acousticness: 0.3,
      instrumentalness: 0.1,
      speechiness: 0.1,
      liveness: 0.15,
    };
  }
  const sum = withFeatures.reduce(
    (acc, t) => {
      const f = t.audioFeatures!;
      return {
        energy: acc.energy + f.energy,
        valence: acc.valence + f.valence,
        danceability: acc.danceability + f.danceability,
        tempo: acc.tempo + f.tempo,
        acousticness: acc.acousticness + f.acousticness,
        instrumentalness: acc.instrumentalness + f.instrumentalness,
        speechiness: acc.speechiness + f.speechiness,
        liveness: acc.liveness + f.liveness,
      };
    },
    {
      energy: 0,
      valence: 0,
      danceability: 0,
      tempo: 0,
      acousticness: 0,
      instrumentalness: 0,
      speechiness: 0,
      liveness: 0,
    }
  );
  const n = withFeatures.length;
  return {
    energy: sum.energy / n,
    valence: sum.valence / n,
    danceability: sum.danceability / n,
    tempo: sum.tempo / n,
    acousticness: sum.acousticness / n,
    instrumentalness: sum.instrumentalness / n,
    speechiness: sum.speechiness / n,
    liveness: sum.liveness / n,
  };
}

export function findSimilarTracks(track: Track, pool: Track[], limit = 6): Track[] {
  const f = track.audioFeatures;
  const scored = pool
    .filter((t) => t.id !== track.id)
    .map((t) => {
      let score = 0;
      if (t.genre && track.genre && t.genre === track.genre) score += 3;
      if (f && t.audioFeatures) {
        const tf = t.audioFeatures;
        score +=
          2 -
          (Math.abs(f.energy - tf.energy) +
            Math.abs(f.valence - tf.valence) +
            Math.abs(f.danceability - tf.danceability)) /
            3;
      }
      return { track: t, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.track);
}

export function buildArtistInsight(
  name: string,
  topTracks: Track[],
  velocity: number
): ArtistInsight {
  const genres = [...new Set(topTracks.map((t) => t.genre).filter(Boolean))];
  const highlights: string[] = [];

  if (velocity > 200) highlights.push(`상승 지수 ${velocity}% — 급부상 중`);
  if (topTracks[0]?.rank) highlights.push(`대표곡 '${topTracks[0].title}' 차트 ${topTracks[0].rank}위`);
  if (genres.length) highlights.push(`주요 장르: ${genres.slice(0, 3).join(", ")}`);
  highlights.push(`차트 내 수록곡 ${topTracks.length}곡 분석`);

  const summary = `${name}은(는) 현재 차트에서 ${velocity > 150 ? "높은 상승세" : "안정적인 인기"}를 보이고 있습니다. ${genres[0] ? `${genres[0]} 중심의` : ""} 사운드로 리스너들의 주목을 받고 있으며, 최근 트랙들이 플랫폼 차트 전반에 노출되고 있습니다.`;

  return { summary, highlights: highlights.slice(0, 4) };
}
