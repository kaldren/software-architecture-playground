import { InMemoryInventoryStore } from "../01-inventory/adapters/in-memory-store.ts";
import { Inventory } from "../01-inventory/core/inventory.ts";
import { InMemoryReservations } from "./adapters/in-memory-reservations.ts";
import { InventoryModule } from "./adapters/inventory-module.ts";
import { Stock } from "./core/stock.ts";

const inventory = new Inventory(new InMemoryInventoryStore());
const stock = new Stock(new InventoryModule(inventory), new InMemoryReservations());

const show = async (step: string) =>
  console.log(
    `${step}: ${await inventory.onHand("mug")} on hand, ${await stock.available("mug")} available`,
  );

await inventory.receive("mug", 5);
await show("Delivery of 5");

await stock.reserve("order-1", "mug", 3);
await show("Reserve 3 for order-1");

const reserved = await stock.reserve("order-2", "mug", 3);
console.log(`Reserve 3 for order-2: ${reserved ? "ok" : "refused, not enough left"}`);

await stock.release("order-1");
await show("Release order-1");
