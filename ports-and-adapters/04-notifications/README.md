# 4. Notifications: many adapters at once

A port can have several adapters plugged in at the same time. The core writes the message once and sends it through every channel. If one channel is down, the others still work.

![Notifications core sending through one port to email, push and SMS](infographic.svg)

## Where to look

- [core/notifications.ts](core/notifications.ts): the message, and what happens when a channel fails
- [core/ports.ts](core/ports.ts): the `MessageChannel` port
- [demo.ts](demo.ts): a broken channel written in a few lines

## Run it

From the `ports-and-adapters` folder:

```sh
npm run notifications
```

```text
[email to ana@example.com] order-1 is confirmed. Total: 25.00 EUR
[sms to 555-0100] order-1 is confirmed. Total: 25.00 EUR
Failed channels: [ 'push' ]
```

## Trade-off

Every channel gets the same plain text. Rich emails would need a port that passes the order details instead of a finished message.
