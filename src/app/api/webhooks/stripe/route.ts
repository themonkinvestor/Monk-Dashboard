import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      status: "planned",
      message:
        "Stripe webhook verification will use STRIPE_WEBHOOK_SECRET when enabled.",
    },
    { status: 501 },
  );
}
