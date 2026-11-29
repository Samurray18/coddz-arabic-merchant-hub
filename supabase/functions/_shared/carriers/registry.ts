// Carrier registry. Only carriers backed by docs/carriers/*.md are registered.
import type { CarrierAdapter, CarrierKey } from "./types.ts";
import { zrexpressAdapter } from "./zrexpress.ts";

const adapters: Partial<Record<CarrierKey, CarrierAdapter>> = {
  zrexpress: zrexpressAdapter,
};

export const KNOWN_CARRIERS: readonly CarrierKey[] = ["zrexpress"];

export function isKnownCarrier(value: unknown): value is CarrierKey {
  return typeof value === "string" && KNOWN_CARRIERS.includes(value as CarrierKey);
}

export function getCarrier(key: CarrierKey): CarrierAdapter | null {
  return adapters[key] ?? null;
}
