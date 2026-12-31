# Ports and Adapters

A tiny e-commerce shop where the business rules do not know about databases, payment providers or HTTP.

![Callers, core, ports and adapters](infographic.svg)

- **Core**: the business rules.
- **Port**: an interface the core owns.
- **Adapter**: code that connects a port to the real world.

## Examples

Read them in order. Each has its own infographic.

| Example | What it teaches |
| --- | --- |
| [1. Inventory](01-inventory) | Swap the storage |
| [2. Stock](02-stock) | Ask another module through a port |
| [3. Payments](03-payments) | Keep the vendor out |
| [4. Notifications](04-notifications) | Use many adapters at once |
| [5. Orders](05-orders) | Run one use case over many ports |
| [6. App](06-app) | Plug everything together |

## Run

Needs Node.js 24 or newer. There is nothing to install.

```sh
npm run inventory   # or: stock, payments, notifications, orders, app
```

To check the types: `npm install && npm run typecheck`.

## Trade-off

You get more files and interfaces. Worth it when rules matter and the outside world changes, too much for a simple CRUD app.
