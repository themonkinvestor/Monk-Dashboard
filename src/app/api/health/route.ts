import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "monk-dashboard",
    mode: "local-first",
  });
}
