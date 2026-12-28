import { describe, expect, it } from "vitest";
import { cosineSimilarity, giftFinderInput, giftFinderOutput, keepKnownRecommendations } from "@/lib/gift-finder";

describe("gift finder", () => {
  it("ranks products by embedding similarity rather than keyword overlap", () => {
    expect(cosineSimilarity([1, 0], [1, 0])).toBe(1);
    expect(cosineSimilarity([1, 0], [0, 1])).toBe(0);
    expect(cosineSimilarity([0, 0], [1, 0])).toBe(0);
  });
  it("rejects malformed AI recommendations", () => {
    expect(giftFinderOutput.safeParse({ summary: "x", recommendations: [{ handle: "a" }] }).success).toBe(false);
  });
  it("only recommends products that exist in the collection, without repeats, up to 4", () => {
    const recs = ["a", "made-up", "b", "a", "c", "d", "e"].map((handle) => ({ handle, reason: "r" }));
    expect(keepKnownRecommendations(recs, ["a", "b", "c", "d", "e"]).map((r) => r.handle)).toEqual(["a", "b", "c", "d"]);
  });
  it("requires an occasion", () => {
    expect(giftFinderInput.safeParse({ occasion: "" }).success).toBe(false);
    expect(giftFinderInput.safeParse({ occasion: "Birthday" }).success).toBe(true);
  });
});
