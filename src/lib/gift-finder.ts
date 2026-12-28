import { z } from "zod";

export const giftFinderInput = z.object({
  occasion: z.string().trim().min(2, "Tell us the occasion").max(300),
  preferences: z.string().trim().max(500).default(""),
  budget: z.string().trim().max(100).default(""),
});
export type GiftFinderInput = z.infer<typeof giftFinderInput>;

export const giftFinderOutput = z.object({
  summary: z.string().max(1200),
  recommendations: z.array(z.object({
    handle: z.string().max(200),
    reason: z.string().max(500),
  })).max(10),
});

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || !a.length) return 0;
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i] ?? 0, y = b[i] ?? 0;
    dot += x * y;
    normA += x * x;
    normB += y * y;
  }
  return normA && normB ? dot / Math.sqrt(normA * normB) : 0;
}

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
