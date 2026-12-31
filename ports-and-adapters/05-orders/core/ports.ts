export interface OrderRequest {
  sku: string;
  quantity: number;
  cardToken: string;
  customer: { email: string; phone: string };
}

export interface Order {
  id: string;
  request: OrderRequest;
  totalInCents: number;
  status: "confirmed" | "rejected";
  reason?: string;
}

/** Driving port: how the outside world uses orders. */
export interface PlaceOrder {
  place(request: OrderRequest): Promise<Order>;
}

/** Driven ports: what orders needs from the outside world. */
export interface PriceList {
  priceInCents(sku: string): Promise<number | undefined>;
}

export interface StockReservations {
  reserve(orderId: string, sku: string, quantity: number): Promise<boolean>;
  release(orderId: string): Promise<void>;
}

export interface PaymentTaker {
  charge(amountInCents: number, cardToken: string): Promise<{ paid: boolean; reason?: string }>;
}

export interface OrderStore {
  nextId(): Promise<string>;
  save(order: Order): Promise<void>;
}

export interface OrderNotifier {
  confirmed(order: Order): Promise<void>;
}
