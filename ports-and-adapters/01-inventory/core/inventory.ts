import type { InventoryStore } from "./ports.ts";

/** Core: counts the physical units in the warehouse. Knows nothing about files or databases. */
export class Inventory {
  private store: InventoryStore;

  constructor(store: InventoryStore) {
    this.store = store;
  }

  async receive(sku: string, units: number): Promise<number> {
    if (!Number.isInteger(units) || units <= 0) {
      throw new Error("A delivery must contain at least one whole unit");
    }
    const total = (await this.store.load(sku)) + units;
    await this.store.save(sku, total);
    return total;
  }

  onHand(sku: string): Promise<number> {
    return this.store.load(sku);
  }
}
