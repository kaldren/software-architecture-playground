import { ConsoleEmail } from "./adapters/console-email.ts";
import { ConsoleSms } from "./adapters/console-sms.ts";
import { Notifications } from "./core/notifications.ts";
import type { MessageChannel } from "./core/ports.ts";

const customer = { email: "ana@example.com", phone: "555-0100" };

// An adapter can be this small. This one always fails.
const brokenPush: MessageChannel = {
  name: "push",
  send: async () => {
    throw new Error("push service is down");
  },
};

const notifications = new Notifications([new ConsoleEmail(), brokenPush, new ConsoleSms()]);
const failed = await notifications.orderConfirmed(customer, "order-1", 2500);
console.log("Failed channels:", failed);
