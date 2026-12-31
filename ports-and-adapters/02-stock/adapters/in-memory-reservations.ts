import type { Reservation, ReservationStore } from "../core/ports.ts";

/** Adapter: keeps reservations in an array. */
export class InMemoryReservations implements ReservationStore {
  private reservations: Reservation[] = [];

  async forSku(sku: string): Promise<Reservation[]> {
    return this.reservations.filter((r) => r.sku === sku);
  }

  async add(reservation: Reservation): Promise<void> {
    this.reservations.push(reservation);
  }

  async remove(orderId: string): Promise<void> {
    this.reservations = this.reservations.filter((r) => r.orderId !== orderId);
  }
}
