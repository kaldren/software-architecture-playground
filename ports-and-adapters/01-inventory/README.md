# 1. Inventory: swap the storage

**Inventory** counts the units physically in the warehouse. It needs to store that count, but does not care where. So it asks for an `InventoryStore`, and we can plug in memory or a file.

![Inventory core with one storage port and two adapters](infographic.svg)

## Where to look

- [core/inventory.ts](core/inventory.ts): the rules
- [core/ports.ts](core/ports.ts): the port, `load` and `save`
- [adapters/](adapters): the two ways to store a count

## Run it

From the `ports-and-adapters` folder:

```sh
npm run inventory
```

```text
In memory: 15 mugs on hand
JSON file: 15 mugs on hand
JSON file after a restart: 15 mugs on hand
```

## Trade-off

An extra interface for a simple counter. It pays off once you change storage or want to run the rules without a database. Loading and then saving is also not safe when two deliveries arrive at the same moment. A real database adapter would need a port with one atomic "add units" call.
