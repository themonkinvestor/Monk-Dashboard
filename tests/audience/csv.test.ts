import { describe, expect, it } from "vitest";
import { parseAudienceSnapshotCsv } from "@/lib/connectors/audience";
import { calculateCtr, calculateEngagementRate } from "@/lib/metrics";

describe("audience snapshots", () => {
  it("parses audience CSV snapshots", () => {
    const snapshots = parseAudienceSnapshotCsv(
      "source,captured_at,audience_count,reach,impressions,engagement_count,profile_visits,link_clicks\ninstagram,2026-05-01T00:00:00Z,27000,60000,120000,7200,1100,900\n",
    );

    expect(snapshots).toHaveLength(1);
    expect(snapshots[0].source).toBe("instagram");
    expect(snapshots[0].audienceCount).toBe(27000);
  });

  it("calculates engagement rate and CTR without treating audience as revenue", () => {
    expect(calculateEngagementRate(7200, 120000)).toBe(0.06);
    expect(calculateCtr(900, 120000)).toBe(0.0075);
  });
});
