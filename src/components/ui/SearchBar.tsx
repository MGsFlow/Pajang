"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, X, Loader2, Music, User } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { artistDetailHref, trackDetailHref } from "@/components/ui/TrackRow";
import type { Track } from "@/types/music";
import type { SearchArtistResult } from "@/lib/api/itunes";

interface SearchResponse {
  query: string;
  tracks: Track[];
  artists: SearchArtistResult[];
  source: "live" | "mock" | "hybrid";
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const region = useDashboardStore((s) => s.region);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebounce(query, 300);

  const totalItems =
    (results?.tracks.length ?? 0) + (results?.artists.length ?? 0);

  const runSearch = useCallback(
    async (q: string) => {
      const trimmed = q.trim();
      if (trimmed.length < 2) {
        setResults(null);
        setError(null);
        return;
      }

      setIsSearching(true);
      setError(null);

      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&region=${region}&limit=8`
        );
        const data = await res.json();

        if (!res.ok) {
          setError(data.error ?? "검색에 실패했습니다");
          setResults(null);
          return;
        }

        setResults(data as SearchResponse);
        setActiveIndex(-1);
      } catch {
        setError("검색에 실패했습니다");
        setResults(null);
      } finally {
        setIsSearching(false);
      }
    },
    [region]
  );

  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      runSearch(debouncedQuery);
    } else {
      setResults(null);
      setError(null);
    }
  }, [debouncedQuery, runSearch]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goToSearchPage = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setIsOpen(false);
    router.push(`/dashboard/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSelectTrack = (track: Track) => {
    setIsOpen(false);
    setQuery("");
    setResults(null);
    router.push(trackDetailHref(track, region));
  };

  const handleSelectArtist = (artist: SearchArtistResult) => {
    setIsOpen(false);
    setQuery("");
    setResults(null);
    router.push(artistDetailHref(artist.id, artist.name, region));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (e.key === "Enter") {
      if (activeIndex >= 0 && results) {
        const trackCount = results.tracks.length;
        if (activeIndex < trackCount) {
          handleSelectTrack(results.tracks[activeIndex]);
        } else {
          const artist = results.artists[activeIndex - trackCount];
          if (artist) handleSelectArtist(artist);
        }
      } else {
        goToSearchPage(query);
      }
      return;
    }

    if (!results || totalItems === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % totalItems);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? totalItems - 1 : i - 1));
    }
  };

  const showDropdown =
    isOpen && query.trim().length >= 2 && (isSearching || results || error);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div
        className={cn(
          "flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 transition-all",
          isOpen && "border-accent/50 shadow-[0_0_20px_var(--accent-glow)]"
        )}
      >
        {isSearching ? (
          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-accent" />
        ) : (
          <Search className="h-3.5 w-3.5 shrink-0 text-accent-secondary" />
        )}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="트랙, 아티스트 검색..."
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted sm:w-44"
          aria-label="음악 검색"
          aria-expanded={Boolean(showDropdown)}
          role="combobox"
          autoComplete="off"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults(null);
              setError(null);
              inputRef.current?.focus();
            }}
            className="text-muted hover:text-accent"
            aria-label="검색어 지우기"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="absolute right-0 top-full z-50 mt-2 w-[min(100vw-2rem,360px)] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-accent/10">
          {error && (
            <p className="px-4 py-3 text-sm text-danger">{error}</p>
          )}

          {isSearching && !results && !error && (
            <p className="px-4 py-3 text-sm text-muted">검색 중...</p>
          )}

          {results && !isSearching && totalItems === 0 && (
            <p className="px-4 py-3 text-sm text-muted">
              &apos;{results.query}&apos;에 대한 결과가 없습니다
            </p>
          )}

          {results && results.tracks.length > 0 && (
            <div className="border-b border-border-subtle">
              <p className="flex items-center gap-1.5 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
                <Music className="h-3 w-3" /> 트랙
              </p>
              {results.tracks.map((track, i) => (
                <button
                  key={track.id}
                  onClick={() => handleSelectTrack(track)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                    activeIndex === i
                      ? "bg-accent/12 text-accent"
                      : "hover:bg-card-hover"
                  )}
                >
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-card-hover">
                    <Image
                      src={track.artworkUrl}
                      alt=""
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{track.title}</p>
                    <p className="truncate text-xs text-muted">{track.artist}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results && results.artists.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
                <User className="h-3 w-3" /> 아티스트
              </p>
              {results.artists.map((artist, i) => {
                const idx = (results.tracks.length) + i;
                return (
                  <button
                    key={artist.id}
                    onClick={() => handleSelectArtist(artist)}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                      activeIndex === idx
                        ? "bg-accent/12 text-accent"
                        : "hover:bg-card-hover"
                    )}
                  >
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-card-hover">
                      <Image
                        src={artist.imageUrl}
                        alt=""
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{artist.name}</p>
                      {artist.genre && (
                        <p className="truncate text-xs text-muted">{artist.genre}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {results && totalItems > 0 && (
            <button
              onClick={() => goToSearchPage(query)}
              className="w-full border-t border-border-subtle px-4 py-2.5 text-center text-xs font-medium text-accent-secondary hover:bg-card-hover"
            >
              &apos;{results.query}&apos; 전체 결과 보기 →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
