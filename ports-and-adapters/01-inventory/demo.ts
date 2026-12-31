import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { InMemoryInventoryStore } from "./adapters/in-memory-store.ts";
import { JsonFileInventoryStore } from "./adapters/json-file-store.ts";
import { Inventory } from "./core/inventory.ts";
import type { InventoryStore } from "./core/ports.ts";

// The same steps run against both adapters. Only the constructor argument changes.
async function receiveTwoDeliveries(name: string, store: InventoryStore) {
  const inventory = new Inventory(store);
  await inventory.receive("mug", 10);
  await inventory.receive("mug", 5);
  console.log(`${name}: ${await inventory.onHand("mug")} mugs on hand`);
}

const folder = await mkdtemp(join(tmpdir(), "inventory-"));
const file = join(folder, "inventory.json");

await receiveTwoDeliveries("In memory", new InMemoryInventoryStore());
await receiveTwoDeliveries("JSON file", new JsonFileInventoryStore(file));

const afterRestart = new Inventory(new JsonFileInventoryStore(file));
console.log(`JSON file after a restart: ${await afterRestart.onHand("mug")} mugs on hand`);

await rm(folder, { recursive: true });
