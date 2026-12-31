import type { Notifications } from "../../04-notifications/core/notifications.ts";
import type { Payments } from "../../03-payments/core/payments.ts";
import type { Order, OrderNotifier, PaymentTaker } from "../../05-orders/core/ports.ts";

/** Adapter: lets orders take money through the payments module. */
export class PaymentsModule implements PaymentTaker {
  private payments: Payments;

  constructor(payments: Payments) {
    this.payments = payments;
  }

  async charge(amountInCents: number, cardToken: string) {
    const result = await this.payments.take(amountInCents, cardToken);
    return result.approved ? { paid: true } : { paid: false, reason: result.reason };
  }
}

/** Adapter: lets orders tell customers through the notifications module. */
export class NotificationsModule implements OrderNotifier {
  private notifications: Notifications;

  constructor(notifications: Notifications) {
    this.notifications = notifications;
  }

  async confirmed(order: Order): Promise<void> {
    await this.notifications.orderConfirmed(order.request.customer, order.id, order.totalInCents);
  }
}
