import type { CardProcessor, PaymentResult } from "../core/ports.ts";
import { NordPayDeclined, type NordPaySdk } from "../vendors/nord-pay.ts";

/** Adapter: translates cents to euros, and a thrown decline to a normal result. */
export class NordPayProcessor implements CardProcessor {
  private sdk: NordPaySdk;

  constructor(sdk: NordPaySdk) {
    this.sdk = sdk;
  }

  async charge(amountInCents: number, cardToken: string): Promise<PaymentResult> {
    try {
      const paymentId = await this.sdk.pay((amountInCents / 100).toFixed(2), cardToken);
      return { approved: true, paymentId };
    } catch (error) {
      if (error instanceof NordPayDeclined) return { approved: false, reason: error.message };
      throw error; // An outage is not a decline.
    }
  }
}
