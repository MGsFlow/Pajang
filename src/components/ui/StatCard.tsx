import { cn } from "@/lib/utils/cn";
import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  iconColor?: string;
  accent?: "coral" | "cyan" | "lime" | "purple";
}

const accentStyles = {
  coral: "from-accent/20 to-accent/5 text-accent border-accent/20",
  cyan: "from-accent-secondary/20 to-accent-secondary/5 text-accent-secondary border-accent-secondary/20",
  lime: "from-accent-lime/20 to-accent-lime/5 text-accent-lime border-accent-lime/30",
  purple: "from-accent-tertiary/20 to-accent-tertiary/5 text-accent-tertiary border-accent-tertiary/20",
};

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  accent = "coral",
}: StatCardProps) {
  const TrendIcon =
    change === undefined ? null : change > 0 ? TrendingUp : change < 0 ? TrendingDown : Minus;

  return (
    <div className="group rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_30px_var(--accent-glow)]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        <div
          className={cn(
            "rounded-xl border bg-gradient-to-br p-2 transition-transform group-hover:scale-110",
            accentStyles[accent]
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-2xl font-black tracking-tight text-gradient-warm">{value}</p>
      {change !== undefined && TrendIcon && (
        <div
          className={cn(
            "mt-1.5 flex items-center gap-1 text-xs font-medium",
            change > 0 ? "text-success" : change < 0 ? "text-danger" : "text-muted"
          )}
        >
          <TrendIcon className="h-3 w-3" />
          <span>{change > 0 ? "+" : ""}{change}% 지난주 대비</span>
        </div>
      )}
    </div>
  );
}
