import { FixedPriceList } from "./adapters/fixed-price-list.ts";
import { InMemoryOrderStore } from "./adapters/in-memory-order-store.ts";
import { Orders } from "./core/orders.ts";
import type { OrderNotifier, PaymentTaker, StockReservations } from "./core/ports.ts";

// Tiny stand-ins: the order core runs without the real stock, payments or notifications.
const stock: StockReservations = {
  reserve: async (id, sku, quantity) => {
    console.log(`  stock: reserve ${quantity} x ${sku} for ${id}`);
    return quantity <= 5;
  },
  release: async (id) => console.log(`  stock: release ${id}`),
};
const payments: PaymentTaker = {
  charge: async (cents, card) => {
    console.log(`  payments: charge ${cents} cents`);
    return card === "card-ok" ? { paid: true } : { paid: false, reason: "card declined" };
  },
};
const notifier: OrderNotifier = {
  confirmed: async (order) => console.log(`  notifier: tell ${order.request.customer.email}`),
};

const orders = new Orders({
  prices: new FixedPriceList(),
  store: new InMemoryOrderStore(),
  stock,
  payments,
  notifier,
});

const customer = { email: "ana@example.com", phone: "555-0100" };

async function tryOrder(title: string, quantity: number, cardToken: string) {
  console.log(title);
  const order = await orders.place({ sku: "mug", quantity, cardToken, customer });
  console.log(`  => ${order.status}${order.reason ? ` (${order.reason})` : ""}`);
}

await tryOrder("Everything works", 2, "card-ok");
await tryOrder("Too many", 6, "card-ok");
await tryOrder("Card declined", 2, "card-declined");
