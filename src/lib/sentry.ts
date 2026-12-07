/**
 * Client-side Sentry init (no-op without VITE_SENTRY_DSN).
 * PII scrubbing is always applied before sending: emails and phone numbers
 * (incl. Algerian 05/06/07 and +213 formats) are redacted from every string
 * in the event payload.
 */

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE_RE = /(?:\+213|00213|0)(?:[ \t.-]*\d){9,}/g;

export function scrubString(value: string): string {
  return value.replace(EMAIL_RE, "[email]").replace(PHONE_RE, "[phone]");
}

export function scrubPii<T>(value: T, seen = new WeakSet<object>(), depth = 0): T {
  if (typeof value === "string") return scrubString(value) as T;
  if (value === null || typeof value !== "object" || depth > 8) return value;
  if (seen.has(value as object)) return value;
  seen.add(value as object);
  if (Array.isArray(value)) {
    return value.map((item) => scrubPii(item, seen, depth + 1)) as T;
  }
  const out: Record<string, unknown> = {};
  for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
    out[key] = scrubPii(v, seen, depth + 1);
  }
  return out as T;
}

let initialized = false;

export async function initSentry(): Promise<void> {
  if (initialized || typeof window === "undefined") return;
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const dsn = env?.["VITE_SENTRY_DSN"];
  if (!dsn) return;
  initialized = true;
  const Sentry = await import("@sentry/react");
  Sentry.init({
    dsn,
    environment: env?.["MODE"],
    tracesSampleRate: 0,
    beforeSend: (event) => scrubPii(event),
  });
}
