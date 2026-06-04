import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      status: "planned",
      message: "CSV import endpoints are scaffolded for local MVP implementation.",
    },
    { status: 501 },
  );
}
