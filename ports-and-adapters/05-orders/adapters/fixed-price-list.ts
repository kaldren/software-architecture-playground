import type { PriceList } from "../core/ports.ts";

/** Adapter: a hard-coded catalog. */
export class FixedPriceList implements PriceList {
  private prices = new Map([
    ["mug", 1250],
    ["lamp", 4000],
  ]);

  async priceInCents(sku: string): Promise<number | undefined> {
    return this.prices.get(sku);
  }
}
