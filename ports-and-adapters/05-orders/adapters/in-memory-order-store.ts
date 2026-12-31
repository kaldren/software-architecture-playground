import type { Order, OrderStore } from "../core/ports.ts";

/** Adapter: keeps orders in a Map and numbers them 1, 2, 3... */
export class InMemoryOrderStore implements OrderStore {
  private orders = new Map<string, Order>();
  private lastNumber = 0;

  async nextId(): Promise<string> {
    this.lastNumber += 1;
    return `order-${this.lastNumber}`;
  }

  async save(order: Order): Promise<void> {
    this.orders.set(order.id, order);
  }
}
