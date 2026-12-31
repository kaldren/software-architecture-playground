export type PaymentResult =
  | { approved: true; paymentId: string }
  | { approved: false; reason: string };

/** Driven port: written in our own words, not in any provider's words. */
export interface CardProcessor {
  charge(amountInCents: number, cardToken: string): Promise<PaymentResult>;
}
