export type PaymentRequirement = "50% advance";

/** Every order uses a 50% advance, regardless of its total. */
export function getPaymentRequirement(_orderTotal: number): PaymentRequirement {
  return "50% advance";
}
