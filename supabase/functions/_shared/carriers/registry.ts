// Carrier registry. Only carriers backed by docs/carriers/*.md are registered.
import type { CarrierAdapter, CarrierKey } from "./types.ts";
import { zrexpressAdapter } from "./zrexpress.ts";
import {
  ecomdeliveryAdapter,
  osenexpressAdapter,
  terminaldeliveryAdapter,
  zimouAdapter,
} from "./dzship.ts";

const adapters: Partial<Record<CarrierKey, CarrierAdapter>> = {
  zrexpress: zrexpressAdapter,
  ecomdelivery: ecomdeliveryAdapter,
  osenexpress: osenexpressAdapter,
  terminaldelivery: terminaldeliveryAdapter,
  zimou: zimouAdapter,
};

export const KNOWN_CARRIERS: readonly CarrierKey[] = [
  "zrexpress",
  "ecomdelivery",
  "osenexpress",
  "terminaldelivery",
  "zimou",
];

export function isKnownCarrier(value: unknown): value is CarrierKey {
  return typeof value === "string" && KNOWN_CARRIERS.includes(value as CarrierKey);
}

export function getCarrier(key: CarrierKey): CarrierAdapter | null {
  return adapters[key] ?? null;
}
