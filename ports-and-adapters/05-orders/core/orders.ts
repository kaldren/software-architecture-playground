import type {
  Order,
  OrderNotifier,
  OrderRequest,
  OrderStore,
  PaymentTaker,
  PlaceOrder,
  PriceList,
  StockReservations,
} from "./ports.ts";

export interface OrderPorts {
  prices: PriceList;
  stock: StockReservations;
  payments: PaymentTaker;
  store: OrderStore;
  notifier: OrderNotifier;
}

/** Core: the steps of placing an order, using only ports. */
export class Orders implements PlaceOrder {
  private ports: OrderPorts;

  constructor(ports: OrderPorts) {
    this.ports = ports;
  }

  async place(request: OrderRequest): Promise<Order> {
    const { prices, stock, payments, store, notifier } = this.ports;
    const { sku, quantity, cardToken } = request;
    const id = await store.nextId();

    const finish = async (status: Order["status"], totalInCents: number, reason?: string) => {
      const order: Order = { id, request, totalInCents, status, reason };
      await store.save(order);
      return order;
    };

    if (!Number.isInteger(quantity) || quantity < 1) return finish("rejected", 0, "invalid quantity");

    const price = await prices.priceInCents(sku);
    if (price === undefined) return finish("rejected", 0, "unknown product");
    const total = price * quantity;

    if (!(await stock.reserve(id, sku, quantity))) return finish("rejected", total, "out of stock");

    const payment = await payments.charge(total, cardToken);
    if (!payment.paid) {
      await stock.release(id); // Undo the reservation so others can buy.
      return finish("rejected", total, payment.reason);
    }

    const order = await finish("confirmed", total);
    await notifier.confirmed(order);
    return order;
  }
}
