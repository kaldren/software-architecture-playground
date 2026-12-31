import type { Contact, MessageChannel } from "../core/ports.ts";

/** Adapter: prints the text message. A real one would call an SMS service here. */
export class ConsoleSms implements MessageChannel {
  name = "sms";

  async send(to: Contact, message: string): Promise<void> {
    console.log(`[sms to ${to.phone}] ${message}`);
  }
}
