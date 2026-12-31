import type { Inventory } from "../../01-inventory/core/inventory.ts";
import type { OnHandSource } from "../core/ports.ts";

/** Adapter: answers stock's question by asking the inventory module. */
export class InventoryModule implements OnHandSource {
  private inventory: Inventory;

  constructor(inventory: Inventory) {
    this.inventory = inventory;
  }

  onHand(sku: string): Promise<number> {
    return this.inventory.onHand(sku);
  }
}
