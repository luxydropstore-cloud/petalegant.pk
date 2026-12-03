import { z } from "zod";

export const giftFinderInput = z.object({
  occasion: z.string().trim().min(2, "Tell us the occasion").max(300),
  preferences: z.string().trim().max(500).default(""),
  budget: z.string().trim().max(100).default(""),
});
export type GiftFinderInput = z.infer<typeof giftFinderInput>;

export interface GiftRecommendation {
  handle: string;
  reason: string;
}
export interface GiftFinderResult {
  summary: string;
  recommendations: GiftRecommendation[];
  error?: string;
}

/** Keep only products that really exist in the collection, without duplicates, max 4. */
export function keepKnownRecommendations(recs: GiftRecommendation[], knownHandles: string[]): GiftRecommendation[] {
  const known = new Set(knownHandles);
  const seen = new Set<string>();
  return recs
    .filter((r) => known.has(r.handle) && !seen.has(r.handle) && seen.add(r.handle))
    .slice(0, 4);
}
