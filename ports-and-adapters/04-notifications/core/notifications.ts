import type { Contact, MessageChannel } from "./ports.ts";

/** Core: decides what to say, and that one broken channel never blocks the others. */
export class Notifications {
  private channels: MessageChannel[];

  constructor(channels: MessageChannel[]) {
    this.channels = channels;
  }

  /** Returns the names of the channels that failed. */
  async orderConfirmed(to: Contact, orderId: string, totalInCents: number): Promise<string[]> {
    const message = `${orderId} is confirmed. Total: ${(totalInCents / 100).toFixed(2)} EUR`;
    const failed: string[] = [];
    for (const channel of this.channels) {
      try {
        await channel.send(to, message);
      } catch {
        failed.push(channel.name);
      }
    }
    return failed;
  }
}
