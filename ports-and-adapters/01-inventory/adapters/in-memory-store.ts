import type { InventoryStore } from "../core/ports.ts";

/** Adapter: keeps counts in a Map. Fast, and gone when the program ends. */
export class InMemoryInventoryStore implements InventoryStore {
  private units = new Map<string, number>();

  async load(sku: string): Promise<number> {
    return this.units.get(sku) ?? 0;
  }

  async save(sku: string, units: number): Promise<void> {
    this.units.set(sku, units);
  }
}
