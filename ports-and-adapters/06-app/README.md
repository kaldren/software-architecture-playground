# 6. App: plug everything together

The real modules replace the stand-ins from example 5, and the orders core does not change. HTTP and the command line are two **driving adapters** that call the same `PlaceOrder` port.

![HTTP and CLI adapters calling the same orders core](infographic.svg)

## Where to look

- [build-app.ts](build-app.ts): the only file that picks adapters (the "composition root")
- [adapters/http-adapter.ts](adapters/http-adapter.ts) and [adapters/cli-adapter.ts](adapters/cli-adapter.ts): the ways in
- [adapters/module-adapters.ts](adapters/module-adapters.ts): bridges to payments and notifications

## Run it

From the `ports-and-adapters` folder:

```sh
npm run app
```

```text
Mugs available: 5

CLI: order 2 mugs
[email to ana@example.com] order-1 is confirmed. Total: 25.00 EUR
[sms to 555-0100] order-1 is confirmed. Total: 25.00 EUR
order-1 confirmed
Mugs available: 3

HTTP: order 3 mugs with card-declined
409 { id: 'order-2', status: 'rejected', reason: 'card declined' }
Mugs available: 3

HTTP: order 3 mugs with card-ok
[email to ben@example.com] order-3 is confirmed. Total: 37.50 EUR
[sms to 555-0101] order-3 is confirmed. Total: 37.50 EUR
201 { id: 'order-3', status: 'confirmed' }
Mugs available: 0
```

## Try it yourself

```sh
npm run cli -- lamp 1
npm run cli -- mug 2 card-declined
npm run serve
```

With the server running, in another terminal:

```sh
curl -X POST localhost:3000/orders -d '{"sku":"mug","quantity":2,"cardToken":"card-ok","customer":{"email":"ana@example.com","phone":"555-0100"}}'
```

Data lives in memory, so every start begins with 5 mugs and 2 lamps.

## Trade-off

All the wiring is by hand and in one file. That is easy to follow at this size, while a large app may want a dependency injection library.
