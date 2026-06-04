import type { AttributionTouchpoint, RevenueEvent } from "@/lib/types";

export function hasAttributionEvidence(touchpoint: AttributionTouchpoint) {
  return Boolean(
    touchpoint.campaignId ||
      touchpoint.referralCode ||
      touchpoint.stripeMetadataKey ||
      touchpoint.landingPage ||
      touchpoint.contentId,
  );
}

export function canAttributeAudienceToRevenue(
  touchpoint: AttributionTouchpoint,
  event: RevenueEvent,
) {
  if (event.recognitionBasis !== "actual" && event.recognitionBasis !== "expected") {
    return false;
  }

  if (!hasAttributionEvidence(touchpoint)) {
    return false;
  }

  if (touchpoint.convertedRevenueEventId) {
    return touchpoint.convertedRevenueEventId === event.id;
  }

  return touchpoint.customerRef !== undefined && touchpoint.customerRef === event.customerRef;
}
