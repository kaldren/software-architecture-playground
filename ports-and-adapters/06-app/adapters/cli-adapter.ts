import type { PlaceOrder } from "../../05-orders/core/ports.ts";

/** Driving adapter: turns command-line words into an order. */
export async function runCli(args: string[], orders: PlaceOrder): Promise<string> {
  const [sku, quantity, cardToken = "card-ok"] = args;
  if (!sku || !quantity) return "Usage: npm run cli -- <sku> <quantity> [card]";

  const order = await orders.place({
    sku,
    quantity: Number(quantity),
    cardToken,
    customer: { email: "ana@example.com", phone: "555-0100" },
  });
  return `${order.id} ${order.status}${order.reason ? `: ${order.reason}` : ""}`;
}
