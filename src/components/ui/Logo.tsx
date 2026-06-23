"use client";

import { cn } from "@/lib/utils/cn";
import { APP_NAME, APP_NAME_KR, APP_SUBTITLE } from "@/lib/constants";

interface LogoProps {
  collapsed?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function Logo({ collapsed, size = "md", className }: LogoProps) {
  const iconSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const barH = size === "sm" ? "h-3" : "h-4";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative flex shrink-0 items-end justify-center gap-0.5 rounded-xl p-2",
          iconSize,
          "bg-gradient-to-br from-accent/20 via-accent-tertiary/15 to-accent-secondary/20",
          "border border-accent/30 shadow-lg shadow-accent/10"
        )}
      >
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              "wave-bar w-1 rounded-full",
              barH,
              i % 2 === 0
                ? "bg-accent-secondary"
                : "bg-accent"
            )}
          />
        ))}
      </div>

      {!collapsed && (
        <div className="min-w-0">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-black tracking-tight text-shimmer">
              {APP_NAME_KR}
            </span>
            <span className="font-mono text-[10px] font-bold tracking-widest text-accent-secondary">
              {APP_NAME}
            </span>
          </div>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">
            {APP_SUBTITLE}
          </p>
        </div>
      )}
    </div>
  );
}
