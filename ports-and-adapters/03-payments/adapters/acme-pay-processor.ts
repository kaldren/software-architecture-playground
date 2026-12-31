import type { CardProcessor, PaymentResult } from "../core/ports.ts";
import type { AcmePaySdk } from "../vendors/acme-pay.ts";

/** Adapter: translates between our port and AcmePay. */
export class AcmePayProcessor implements CardProcessor {
  private sdk: AcmePaySdk;

  constructor(sdk: AcmePaySdk) {
    this.sdk = sdk;
  }

  async charge(amountInCents: number, cardToken: string): Promise<PaymentResult> {
    const charge = await this.sdk.createCharge({
      amount: amountInCents,
      currency: "eur",
      source: cardToken,
    });
    return charge.status === "succeeded"
      ? { approved: true, paymentId: charge.id }
      : { approved: false, reason: charge.failure_message };
  }
}
