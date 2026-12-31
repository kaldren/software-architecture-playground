import type { OnHandSource, ReservationStore } from "./ports.ts";

/** Core: decides what can still be sold. Available = on hand - reserved. */
export class Stock {
  private onHandSource: OnHandSource;
  private reservations: ReservationStore;

  constructor(onHandSource: OnHandSource, reservations: ReservationStore) {
    this.onHandSource = onHandSource;
    this.reservations = reservations;
  }

  async available(sku: string): Promise<number> {
    const onHand = await this.onHandSource.onHand(sku);
    const reserved = await this.reservations.forSku(sku);
    return reserved.reduce((left, r) => left - r.quantity, onHand);
  }

  /** Returns false when there is not enough left to sell. */
  async reserve(orderId: string, sku: string, quantity: number): Promise<boolean> {
    if (quantity > (await this.available(sku))) return false;
    await this.reservations.add({ orderId, sku, quantity });
    return true;
  }

  release(orderId: string): Promise<void> {
    return this.reservations.remove(orderId);
  }
}
