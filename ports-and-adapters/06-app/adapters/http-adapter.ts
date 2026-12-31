import { createServer, type Server } from "node:http";
import { json } from "node:stream/consumers";
import type { OrderRequest, PlaceOrder } from "../../05-orders/core/ports.ts";

/** Driving adapter: turns POST /orders into an order. */
export function createHttpServer(orders: PlaceOrder): Server {
  return createServer(async (req, res) => {
    const reply = (status: number, body: unknown) =>
      res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));

    if (req.method !== "POST" || req.url !== "/orders") return reply(404, { error: "not found" });

    const body = await json(req).catch(() => undefined);
    if (!isOrderRequest(body)) return reply(400, { error: "invalid order" });

    try {
      const { id, status, reason } = await orders.place(body);
      reply(status === "confirmed" ? 201 : 409, { id, status, reason });
    } catch {
      reply(500, { error: "something went wrong" });
    }
  });
}

function isOrderRequest(body: any): body is OrderRequest {
  return (
    typeof body?.sku === "string" &&
    typeof body.quantity === "number" &&
    typeof body.cardToken === "string" &&
    typeof body.customer?.email === "string" &&
    typeof body.customer.phone === "string"
  );
}
