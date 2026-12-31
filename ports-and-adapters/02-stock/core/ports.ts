/** Driven port: where stock learns how many units physically exist. */
export interface OnHandSource {
  onHand(sku: string): Promise<number>;
}

export interface Reservation {
  orderId: string;
  sku: string;
  quantity: number;
}

/** Driven port: where stock remembers what is promised to customers. */
export interface ReservationStore {
  forSku(sku: string): Promise<Reservation[]>;
  add(reservation: Reservation): Promise<void>;
  remove(orderId: string): Promise<void>;
}
