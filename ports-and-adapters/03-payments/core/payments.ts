import type { CardProcessor, PaymentResult } from "./ports.ts";

const LIMIT_IN_CENTS = 100_000;

/** Core: our payment rules. They hold whichever provider is plugged in. */
export class Payments {
  private processor: CardProcessor;

  constructor(processor: CardProcessor) {
    this.processor = processor;
  }

  async take(amountInCents: number, cardToken: string): Promise<PaymentResult> {
    if (amountInCents > LIMIT_IN_CENTS) {
      return { approved: false, reason: "over the 1000 EUR limit" };
    }
    return this.processor.charge(amountInCents, cardToken);
  }
}
