import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Shared browser-safe UUID check for tenant/store identifiers. */
export function isUuid(value: string): boolean {
  return UUID_RE.test(value.trim());
}

/** Algeria has used a fixed UTC+1 offset year-round since 1981. */
export const ALGERIA_UTC_OFFSET = "+01:00";
export const ALGERIA_TIME_ZONE = "Africa/Algiers";

/**
 * YYYY-MM-DD for the given instant in Algeria time, independent of the
 * device's timezone. Use this instead of `toISOString().slice(0, 10)` so
 * orders placed after local midnight are not filed under the previous day.
 */
export function algeriaDateISO(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: ALGERIA_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

/** Inclusive timestamp bounds for an Algeria calendar-day range. */
export function algeriaRangeBounds(range: { from: string; to: string }): {
  from: string;
  to: string;
} {
  return {
    from: `${range.from}T00:00:00${ALGERIA_UTC_OFFSET}`,
    to: `${range.to}T23:59:59.999999${ALGERIA_UTC_OFFSET}`,
  };
}
