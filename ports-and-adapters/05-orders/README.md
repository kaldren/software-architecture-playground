# 5. Orders: one use case, many ports

Placing an order needs prices, stock, payment, storage and a notification. The core only knows the **steps**, and each port does one job. If the payment is refused, the core releases the reserved stock.

This example also has a **driving port**, `PlaceOrder`: the way in for callers. The other five are **driven ports**: the way out.

![Orders core with one driving port and five driven ports](infographic.svg)

## Where to look

- [core/orders.ts](core/orders.ts): the steps
- [core/ports.ts](core/ports.ts): the way in and the ways out
- [demo.ts](demo.ts): stand-ins for stock, payments and the notifier

## Run it

From the `ports-and-adapters` folder:

```sh
npm run orders
```

```text
Everything works
  stock: reserve 2 x mug for order-1
  payments: charge 2500 cents
  notifier: tell ana@example.com
  => confirmed
Too many
  stock: reserve 6 x mug for order-2
  => rejected (out of stock)
Card declined
  stock: reserve 2 x mug for order-3
  payments: charge 2500 cents
  stock: release order-3
  => rejected (card declined)
```

## Trade-off

Many ports means more wiring. Also, if the program crashes or a provider goes down halfway, nothing undoes the earlier steps. Real shops add retries or a saga for that. To stay simple, an order holds one product, and shipping is left out.
