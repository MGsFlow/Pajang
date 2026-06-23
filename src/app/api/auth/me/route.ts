import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, getUserBySessionToken } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const user = getUserBySessionToken(token);

  if (!user) {
    return NextResponse.json({ error: "인증되지 않음" }, { status: 401 });
  }

  return NextResponse.json({ user });
}
