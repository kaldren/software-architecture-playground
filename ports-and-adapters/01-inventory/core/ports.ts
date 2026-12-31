/** Driven port: what the inventory core needs from any kind of storage. */
export interface InventoryStore {
  load(sku: string): Promise<number>;
  save(sku: string, units: number): Promise<void>;
}
