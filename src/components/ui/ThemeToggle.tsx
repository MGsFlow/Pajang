"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/stores/useUIStore";

const OPTIONS = [
  { value: "light" as const, icon: Sun, label: "라이트" },
  { value: "dark" as const, icon: Moon, label: "다크" },
  { value: "system" as const, icon: Monitor, label: "시스템" },
];

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact, className }: ThemeToggleProps) {
  const { theme, setTheme } = useUIStore();

  if (compact) {
    const current = OPTIONS.find((o) => o.value === theme) ?? OPTIONS[0];
    const CurrentIcon = current.icon;
    const next =
      theme === "dark" ? "light" : theme === "light" ? "system" : "dark";

    return (
      <button
        onClick={() => setTheme(next)}
        className={cn(
          "rounded-xl border border-border bg-card p-2 text-muted transition-all hover:border-accent/40 hover:text-accent",
          className
        )}
        title={`테마: ${current.label}`}
        aria-label="테마 변경"
      >
        <CurrentIcon className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div
      className={cn(
        "flex gap-0.5 rounded-xl border border-border bg-card p-1",
        className
      )}
    >
      {OPTIONS.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          title={label}
          aria-label={label}
          className={cn(
            "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all",
            theme === value
              ? "bg-accent text-white shadow-md shadow-accent/25"
              : "text-muted hover:text-foreground"
          )}
        >
          <Icon className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
