import { describe, expect, it } from "vitest";
import { getPaymentRequirement } from "@/lib/payment";

describe("booking payment rules", () => {
  it("keeps the 50% advance option for an order of exactly PKR 6,000", () => {
    expect(getPaymentRequirement(6000)).toBe("50% advance");
  });

  it("requires full payment only when the order is above PKR 6,000", () => {
    expect(getPaymentRequirement(6001)).toBe("full payment");
  });
});
