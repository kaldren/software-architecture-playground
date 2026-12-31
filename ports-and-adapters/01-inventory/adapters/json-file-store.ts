import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import type { InventoryStore } from "../core/ports.ts";

/** Adapter: keeps counts in a JSON file, so they survive a restart. */
export class JsonFileInventoryStore implements InventoryStore {
  private path: string;

  constructor(path: string) {
    this.path = path;
  }

  async load(sku: string): Promise<number> {
    return (await this.readAll()).get(sku) ?? 0;
  }

  async save(sku: string, units: number): Promise<void> {
    const all = await this.readAll();
    all.set(sku, units);
    await writeFile(this.path, JSON.stringify([...all]));
  }

  private async readAll(): Promise<Map<string, number>> {
    if (!existsSync(this.path)) return new Map();
    return new Map(JSON.parse(await readFile(this.path, "utf8")));
  }
}
