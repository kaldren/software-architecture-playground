import { createHttpServer } from "./adapters/http-adapter.ts";
import { buildApp } from "./build-app.ts";

const { orders } = await buildApp();
createHttpServer(orders).listen(3000, "127.0.0.1", () =>
  console.log("Listening on http://localhost:3000 (Ctrl+C to stop)"),
);
