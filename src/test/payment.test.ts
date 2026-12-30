import { describe, expect, it } from "vitest";
import { getPaymentRequirement } from "@/lib/payment";

describe("booking payment rules", () => {
  it("requires a 50% advance for a lower-value order", () => {
    expect(getPaymentRequirement(2200)).toBe("50% advance");
  });

  it("requires a 50% advance at the former threshold", () => {
    expect(getPaymentRequirement(6000)).toBe("50% advance");
  });

  it("requires a 50% advance for a higher-value order", () => {
    expect(getPaymentRequirement(100000)).toBe("50% advance");
  });
});
