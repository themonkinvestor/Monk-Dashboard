import Stripe from "stripe";

let stripeClient: Stripe | null = null;

export function getStripeClient(secretKey = process.env.STRIPE_SECRET_KEY) {
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is required for Stripe API access.");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey, {
      appInfo: {
        name: "monk-dashboard",
        version: "0.1.0",
      },
    });
  }

  return stripeClient;
}

export function assertStripeWebhookSecret() {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    throw new Error("STRIPE_WEBHOOK_SECRET is required for webhook verification.");
  }

  return webhookSecret;
}
