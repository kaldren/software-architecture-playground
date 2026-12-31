import type { Contact, MessageChannel } from "../core/ports.ts";

/** Adapter: prints the email. A real one would call a mail service here. */
export class ConsoleEmail implements MessageChannel {
  name = "email";

  async send(to: Contact, message: string): Promise<void> {
    console.log(`[email to ${to.email}] ${message}`);
  }
}
