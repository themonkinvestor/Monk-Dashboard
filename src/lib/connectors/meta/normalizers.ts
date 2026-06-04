import type { AudienceSnapshot, ContentMetric } from "@/lib/types";

type MetaInsightValue = {
  name: string;
  values: Array<{ value: number; end_time?: string }>;
};

export function metricValue(metrics: MetaInsightValue[], name: string) {
  const metric = metrics.find((item) => item.name === name);
  return metric?.values.at(-1)?.value;
}

export function normalizeFacebookPageSnapshot(input: {
  id: string;
  capturedAt: string;
  pageFans?: number;
  reach?: number;
  impressions?: number;
  engagementCount?: number;
  linkClicks?: number;
}): AudienceSnapshot {
  return {
    id: `facebook_snapshot_${input.id}_${input.capturedAt}`,
    source: "facebook",
    capturedAt: input.capturedAt,
    audienceCount: input.pageFans ?? 0,
    reach: input.reach,
    impressions: input.impressions,
    engagementCount: input.engagementCount,
    linkClicks: input.linkClicks,
  };
}

export function normalizeInstagramBusinessSnapshot(input: {
  id: string;
  capturedAt: string;
  followers?: number;
  reach?: number;
  impressions?: number;
  profileVisits?: number;
  engagementCount?: number;
  linkClicks?: number;
}): AudienceSnapshot {
  return {
    id: `instagram_snapshot_${input.id}_${input.capturedAt}`,
    source: "instagram",
    capturedAt: input.capturedAt,
    audienceCount: input.followers ?? 0,
    reach: input.reach,
    impressions: input.impressions,
    profileVisits: input.profileVisits,
    engagementCount: input.engagementCount,
    linkClicks: input.linkClicks,
  };
}

export function normalizeMetaContentMetric(input: {
  source: "facebook" | "instagram";
  contentId: string;
  title: string;
  capturedAt: string;
  publishedAt?: string;
  reach?: number;
  impressions?: number;
  engagementCount?: number;
  linkClicks?: number;
}): ContentMetric {
  return {
    id: `${input.source}_content_${input.contentId}_${input.capturedAt}`,
    source: input.source,
    contentId: input.contentId,
    title: input.title,
    publishedAt: input.publishedAt,
    capturedAt: input.capturedAt,
    reach: input.reach,
    impressions: input.impressions,
    engagementCount: input.engagementCount,
    linkClicks: input.linkClicks,
  };
}
