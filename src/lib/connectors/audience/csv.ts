import Papa from "papaparse";
import { z } from "zod";
import type { AudienceSnapshot } from "@/lib/types";

const audienceSnapshotRowSchema = z.object({
  source: z.enum(["facebook", "instagram", "youtube", "x", "tiktok", "email", "manual"]),
  captured_at: z.string().min(1),
  audience_count: z.coerce.number(),
  reach: z.coerce.number().optional(),
  impressions: z.coerce.number().optional(),
  engagement_count: z.coerce.number().optional(),
  profile_visits: z.coerce.number().optional(),
  link_clicks: z.coerce.number().optional(),
});

export function parseAudienceSnapshotCsv(csv: string): AudienceSnapshot[] {
  const parsed = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors.map((error) => error.message).join("; "));
  }

  return parsed.data.map((row, index) => {
    const normalized = Object.fromEntries(
      Object.entries(row).map(([key, value]) => [
        key.trim().toLowerCase().replace(/\s+/g, "_"),
        value,
      ]),
    );
    const parsedRow = audienceSnapshotRowSchema.parse(normalized);

    return {
      id: `audience_csv_${index}_${parsedRow.source}_${parsedRow.captured_at}`,
      source: parsedRow.source,
      capturedAt: parsedRow.captured_at,
      audienceCount: parsedRow.audience_count,
      reach: parsedRow.reach,
      impressions: parsedRow.impressions,
      engagementCount: parsedRow.engagement_count,
      profileVisits: parsedRow.profile_visits,
      linkClicks: parsedRow.link_clicks,
    };
  });
}
