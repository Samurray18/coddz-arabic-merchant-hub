// Transport layer for carrier APIs: 15s timeout, one retry on 5xx, no secret leakage.
import { CARRIER_MESSAGES, type CarrierMessageKey } from "./messages.ts";

export const CARRIER_TIMEOUT_MS = 15_000;
export const DEFAULT_ZREXPRESS_BASE_URL = "https://api.zrexpress.app";

export class CarrierHttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly messageKey: CarrierMessageKey,
  ) {
    super(CARRIER_MESSAGES[messageKey]);
    this.name = "CarrierHttpError";
  }
}

export function carrierBaseUrl(settings: Record<string, unknown> | null | undefined): string {
  const raw = settings?.["baseUrl"];
  const value = typeof raw === "string" && raw.trim() ? raw.trim() : DEFAULT_ZREXPRESS_BASE_URL;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new CarrierHttpError(0, "invalidInput");
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new CarrierHttpError(0, "invalidInput");
  }
  return url.toString().replace(/\/$/, "");
}

export async function carrierFetch(
  url: string,
  headers: Record<string, string>,
  init: RequestInit = {},
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  let lastStatus = 0;
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CARRIER_TIMEOUT_MS);
    try {
      const response = await fetchImpl(url, {
        ...init,
        headers: { ...headers, ...((init.headers as Record<string, string> | undefined) ?? {}) },
        signal: controller.signal,
      });
      lastStatus = response.status;
      if (response.status >= 500 && attempt === 0) {
        if (response.body && typeof response.body.cancel === "function") {
          try {
            await response.body.cancel();
          } catch {
            // ignore cancellation failures; retry anyway
          }
        }
        continue;
      }
      return response;
    } catch {
      if (attempt === 0) continue;
      throw new CarrierHttpError(0, "network");
    } finally {
      clearTimeout(timer);
    }
  }
  throw new CarrierHttpError(lastStatus || 500, "server");
}

export function ensureOk(response: Response): void {
  if (response.ok) return;
  if (response.status === 401 || response.status === 403) {
    throw new CarrierHttpError(response.status, "authFailed");
  }
  if (response.status === 404) throw new CarrierHttpError(response.status, "notFound");
  if (response.status === 400 || response.status === 422) {
    throw new CarrierHttpError(response.status, "invalidInput");
  }
  throw new CarrierHttpError(response.status, "server");
}

export async function parseJson<T>(response: Response): Promise<T> {
  if (response.status === 204) return null as T;
  try {
    return (await response.json()) as T;
  } catch {
    throw new CarrierHttpError(response.status, "server");
  }
}

/** Returns only a safe Arabic message; never includes headers, URLs or response bodies. */
export function safeCarrierError(error: unknown): string {
  if (error instanceof CarrierHttpError) return error.message;
  return CARRIER_MESSAGES.generic;
}
