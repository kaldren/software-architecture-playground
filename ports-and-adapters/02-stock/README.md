# 2. Stock: ask another module through a port

**Stock** is what we can still sell: units on hand minus units reserved for orders. The on-hand number belongs to [inventory](../01-inventory), but the stock core does not import it. It asks through a port, and a small adapter connects the two.

![Stock core using an on-hand port and a reservation port](infographic.svg)

## Where to look

- [core/stock.ts](core/stock.ts): the `available` and `reserve` rules
- [core/ports.ts](core/ports.ts): the two ports
- [adapters/inventory-module.ts](adapters/inventory-module.ts): the bridge to inventory

## Run it

From the `ports-and-adapters` folder:

```sh
npm run stock
```

```text
Delivery of 5: 5 on hand, 5 available
Reserve 3 for order-1: 5 on hand, 2 available
Reserve 3 for order-2: refused, not enough left
Release order-1: 5 on hand, 5 available
```

## Trade-off

The bridge adds a file that only passes a call along. In return, inventory could move to another service and stock would not change. As in example 1, checking and then reserving is not atomic, so two orders at the same moment could oversell.
