# 3. Payments: keep the vendor out

Two made-up providers do the same job differently. AcmePay takes cents and returns a status. NordPay takes euros as text and throws when a card is declined. Each adapter hides those differences, so the core sees one simple result.

![Payments core with one port and an adapter for each of two providers](infographic.svg)

## Where to look

- [core/payments.ts](core/payments.ts): our own rule, the 1000 EUR limit
- [core/ports.ts](core/ports.ts): the port, in our words
- [adapters/](adapters): one translator per provider
- [vendors/](vendors): the made-up SDKs

## Run it

From the `ports-and-adapters` folder:

```sh
npm run payments
```

```text
AcmePay
  good card:     { approved: true, paymentId: 'acme-1' }
  declined card: { approved: false, reason: 'card declined' }
  over limit:    { approved: false, reason: 'over the 1000 EUR limit' }
NordPay
  good card:     { approved: true, paymentId: 'nord-1' }
  declined card: { approved: false, reason: 'card declined for 25.00 EUR' }
  over limit:    { approved: false, reason: 'over the 1000 EUR limit' }
```

## Trade-off

The port only covers what both providers can do. A special feature of one provider means growing the port or leaving the feature out.
