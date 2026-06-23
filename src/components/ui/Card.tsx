import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  neon?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = { sm: "p-4", md: "p-5", lg: "p-6" };

export function Card({ children, className, glow, neon, padding = "md" }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card transition-all duration-300",
        paddingMap[padding],
        glow && "glow-accent glow-border",
        neon && "surface-neon",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
