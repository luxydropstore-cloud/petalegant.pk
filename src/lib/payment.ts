export const FULL_PAYMENT_THRESHOLD = 6000;

export type PaymentRequirement = "50% advance" | "full payment";

/** Orders up to PKR 6,000 use half advance; only higher orders require full payment. */
export function getPaymentRequirement(orderTotal: number): PaymentRequirement {
  return orderTotal > FULL_PAYMENT_THRESHOLD ? "full payment" : "50% advance";
}
