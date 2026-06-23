"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { RegionSelectCompact } from "@/components/ui/RegionSelect";
import { DataSourceSelect } from "@/components/ui/DataSourceSelect";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SearchBar } from "@/components/ui/SearchBar";
import { Badge } from "@/components/ui/Badge";
import { useDashboardStore } from "@/stores/useDashboardStore";
import { formatRelativeTime } from "@/lib/utils/format";
import { DATA_MODE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

interface HeaderProps {
  title: string;
  description?: string;
  onRefresh?: () => void;
}

export function Header({ title, description, onRefresh }: HeaderProps) {
  const { isLoading, lastFetchedAt, dataMode } = useDashboardStore();

  return (
    <header className="flex flex-col gap-4 border-b border-border bg-card/30 px-6 py-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-gradient">{title}</span>
          </h1>
          <Badge variant={dataMode === "live" ? "success" : "warning"} className="text-[10px]">
            {dataMode === "live" ? DATA_MODE_LABELS.live : DATA_MODE_LABELS.mock}
          </Badge>
        </div>
        {description && (
          <p className="mt-0.5 text-sm text-muted">{description}</p>
        )}
        {lastFetchedAt && (
          <p className="mt-1 text-[10px] text-muted">
            마지막 업데이트: {formatRelativeTime(lastFetchedAt)}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SearchBar className="flex-1 sm:flex-none" />
        <RegionSelectCompact />
        <DataSourceSelect className="hidden md:block" />
        <ThemeToggle compact className="sm:hidden" />
        {onRefresh && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onRefresh}
            disabled={isLoading}
          >
            <RefreshCw className={cn("h-3.5 w-3.5", isLoading && "animate-spin")} />
            새로고침
          </Button>
        )}
      </div>
    </header>
  );
}
