import type { NextRequest } from "next/server";
import type { Region } from "@/types/music";
import { parseDataSourceFilter, type DataSourceFilter } from "@/lib/api/aggregator";

export function getChartParams(request: NextRequest): {
  region: Region;
  source: DataSourceFilter;
} {
  return {
    region: (request.nextUrl.searchParams.get("region") ?? "kr") as Region,
    source: parseDataSourceFilter(request.nextUrl.searchParams.get("source")),
  };
}
