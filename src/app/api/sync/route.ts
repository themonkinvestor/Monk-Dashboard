import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      status: "planned",
      message: "Connector sync jobs will run locally first and later via cron.",
    },
    { status: 501 },
  );
}
