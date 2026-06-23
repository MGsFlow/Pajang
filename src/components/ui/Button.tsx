import { cn } from "@/lib/utils/cn";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "gradient";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary: "bg-accent text-white hover:brightness-110 shadow-lg shadow-accent/30",
  gradient: "btn-gradient hover:brightness-110",
  secondary:
    "bg-card-hover border border-border text-foreground hover:border-accent/40 hover:text-accent",
  ghost: "text-muted hover:text-accent hover:bg-accent/8",
  danger: "bg-danger/10 text-danger hover:bg-danger/20 border border-danger/20",
};

const sizes = {
  sm: "h-8 px-3 text-xs rounded-lg",
  md: "h-9 px-4 text-sm rounded-xl",
  lg: "h-11 px-6 text-sm rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
