import { describe, expect, it } from "vitest";
import { scrubPii, scrubString } from "@/lib/sentry";

describe("sentry PII scrubbing", () => {
  it("redacts emails", () => {
    expect(scrubString("contact merchant@example.com now")).toBe("contact [email] now");
  });

  it("redacts Algerian phone numbers in local and +213 formats", () => {
    expect(scrubString("call 0550 12 34 56")).toBe("call [phone]");
    expect(scrubString("call +213 660 12 34 56")).toBe("call [phone]");
    expect(scrubString("ref 12345")).toBe("ref 12345");
  });

  it("scrubs nested event payloads without touching non-strings", () => {
    const event = {
      message: "failed for user@example.com",
      contexts: { phone: "0660123456", count: 3, ok: true },
      breadcrumbs: [{ message: "called +213550123456" }],
    };
    const scrubbed = scrubPii(event);
    expect(scrubbed.message).toBe("failed for [email]");
    expect(scrubbed.contexts.phone).toBe("[phone]");
    expect(scrubbed.contexts.count).toBe(3);
    expect(scrubbed.contexts.ok).toBe(true);
    expect(scrubbed.breadcrumbs[0]?.message).toBe("called [phone]");
    // original untouched
    expect(event.message).toContain("user@example.com");
  });

  it("handles null/undefined/primitives", () => {
    expect(scrubPii(null)).toBeNull();
    expect(scrubPii(undefined)).toBeUndefined();
    expect(scrubPii(42)).toBe(42);
  });
});
