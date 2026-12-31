import { AcmePayProcessor } from "./adapters/acme-pay-processor.ts";
import { NordPayProcessor } from "./adapters/nord-pay-processor.ts";
import { Payments } from "./core/payments.ts";
import type { CardProcessor } from "./core/ports.ts";
import { AcmePaySdk } from "./vendors/acme-pay.ts";
import { NordPaySdk } from "./vendors/nord-pay.ts";

async function tryProvider(name: string, processor: CardProcessor) {
  const payments = new Payments(processor);
  console.log(name);
  console.log("  good card:    ", await payments.take(2500, "card-ok"));
  console.log("  declined card:", await payments.take(2500, "card-declined"));
  console.log("  over limit:   ", await payments.take(200_000, "card-ok"));
}

await tryProvider("AcmePay", new AcmePayProcessor(new AcmePaySdk()));
await tryProvider("NordPay", new NordPayProcessor(new NordPaySdk()));
