import { NextRequest, NextResponse } from "next/server";
import { searchMusic } from "@/lib/search";
import type { Region } from "@/types/music";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const region = (request.nextUrl.searchParams.get("region") ?? "kr") as Region;
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 20);

  if (!query.trim()) {
    return NextResponse.json(
      { error: "검색어를 입력해주세요" },
      { status: 400 }
    );
  }

  if (query.trim().length < 2) {
    return NextResponse.json(
      { error: "검색어는 2글자 이상 입력해주세요" },
      { status: 400 }
    );
  }

  try {
    const results = await searchMusic(query, region, limit);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "검색에 실패했습니다" },
      { status: 500 }
    );
  }
}
