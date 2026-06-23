"use client";

import { useUIStore, type AutoRefreshMinutes } from "@/stores/useUIStore";
import { cn } from "@/lib/utils/cn";

const REFRESH_OPTIONS: { value: AutoRefreshMinutes; label: string }[] = [
  { value: 0, label: "끔" },
  { value: 5, label: "5분" },
  { value: 15, label: "15분" },
];

interface SettingsPanelProps {
  collapsed?: boolean;
}

export function SettingsPanel({ collapsed }: SettingsPanelProps) {
  const {
    compactTrackList,
    setCompactTrackList,
    autoRefreshMinutes,
    setAutoRefreshMinutes,
  } = useUIStore();

  if (collapsed) return null;

  return (
    <div className="space-y-3 rounded-xl border border-border-subtle bg-card-hover p-3">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
        표시 설정
      </p>

      <label className="flex cursor-pointer items-center justify-between gap-2">
        <span className="text-xs text-muted">컴팩트 목록</span>
        <input
          type="checkbox"
          checked={compactTrackList}
          onChange={(e) => setCompactTrackList(e.target.checked)}
          className="accent-accent"
        />
      </label>
      <p className="text-[10px] leading-relaxed text-muted">
        켜면 트랙 행이 작아지고 제목·아티스트가 한 줄로 표시됩니다.
      </p>

      <div>
        <p className="mb-1.5 text-xs text-muted">자동 새로고침</p>
        <div className="flex gap-1">
          {REFRESH_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setAutoRefreshMinutes(opt.value)}
              className={cn(
                "flex-1 rounded-lg py-1 text-[10px] font-medium transition-all",
                autoRefreshMinutes === opt.value
                  ? "bg-accent/15 text-accent"
                  : "text-muted hover:bg-card"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
