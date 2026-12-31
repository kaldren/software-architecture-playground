export class NordPayDeclined extends Error {}

/** Made-up vendor SDK: takes euros as text and reports a decline by throwing. */
export class NordPaySdk {
  async pay(euros: string, card: string): Promise<string> {
    if (card === "card-declined") throw new NordPayDeclined(`card declined for ${euros} EUR`);
    return "nord-1";
  }
}
