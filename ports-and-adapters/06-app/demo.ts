import type { AddressInfo } from "node:net";
import { once } from "node:events";
import { runCli } from "./adapters/cli-adapter.ts";
import { createHttpServer } from "./adapters/http-adapter.ts";
import { buildApp } from "./build-app.ts";

const { orders, stock } = await buildApp();
const showStock = async () => console.log(`Mugs available: ${await stock.available("mug")}\n`);

await showStock();

console.log("CLI: order 2 mugs");
console.log(await runCli(["mug", "2"], orders));
await showStock();

const server = createHttpServer(orders).listen(0, "127.0.0.1");
await once(server, "listening");
const { port } = server.address() as AddressInfo;

for (const cardToken of ["card-declined", "card-ok"]) {
  console.log(`HTTP: order 3 mugs with ${cardToken}`);
  const response = await fetch(`http://127.0.0.1:${port}/orders`, {
    method: "POST",
    body: JSON.stringify({
      sku: "mug",
      quantity: 3,
      cardToken,
      customer: { email: "ben@example.com", phone: "555-0101" },
    }),
  });
  console.log(response.status, await response.json());
  await showStock();
}

server.close();
