import { InMemoryInventoryStore } from "../01-inventory/adapters/in-memory-store.ts";
import { Inventory } from "../01-inventory/core/inventory.ts";
import { InMemoryReservations } from "../02-stock/adapters/in-memory-reservations.ts";
import { InventoryModule } from "../02-stock/adapters/inventory-module.ts";
import { Stock } from "../02-stock/core/stock.ts";
import { AcmePayProcessor } from "../03-payments/adapters/acme-pay-processor.ts";
import { Payments } from "../03-payments/core/payments.ts";
import { AcmePaySdk } from "../03-payments/vendors/acme-pay.ts";
import { ConsoleEmail } from "../04-notifications/adapters/console-email.ts";
import { ConsoleSms } from "../04-notifications/adapters/console-sms.ts";
import { Notifications } from "../04-notifications/core/notifications.ts";
import { FixedPriceList } from "../05-orders/adapters/fixed-price-list.ts";
import { InMemoryOrderStore } from "../05-orders/adapters/in-memory-order-store.ts";
import { Orders } from "../05-orders/core/orders.ts";
import { NotificationsModule, PaymentsModule } from "./adapters/module-adapters.ts";

/** Composition root: the one place that picks an adapter for every port. */
export async function buildApp() {
  const inventory = new Inventory(new InMemoryInventoryStore());
  const stock = new Stock(new InventoryModule(inventory), new InMemoryReservations());
  const payments = new Payments(new AcmePayProcessor(new AcmePaySdk()));
  const notifications = new Notifications([new ConsoleEmail(), new ConsoleSms()]);

  const orders = new Orders({
    prices: new FixedPriceList(),
    store: new InMemoryOrderStore(),
    stock, // Already has the shape of the port, so it needs no adapter.
    payments: new PaymentsModule(payments),
    notifier: new NotificationsModule(notifications),
  });

  await inventory.receive("mug", 5);
  await inventory.receive("lamp", 2);

  return { orders, stock };
}
