/** Made-up vendor SDK: takes cents and reports a decline in the response. */
export class AcmePaySdk {
  async createCharge(input: { amount: number; currency: string; source: string }) {
    return input.source === "card-declined"
      ? { id: "", status: "failed", failure_message: "card declined" }
      : { id: "acme-1", status: "succeeded", failure_message: "" };
  }
}
