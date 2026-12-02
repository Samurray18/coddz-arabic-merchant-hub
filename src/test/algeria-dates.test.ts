import { describe, expect, it } from "vitest";
import { algeriaDateISO, algeriaRangeBounds } from "@/lib/utils";

describe("Algeria date helpers", () => {
  it("rolls over to the next day at local midnight, not UTC midnight", () => {
    // 23:30 UTC on 31 October is 00:30 on 1 November in Algeria.
    expect(algeriaDateISO(new Date("2026-10-31T23:30:00Z"))).toBe("2026-11-01");
    expect(algeriaDateISO(new Date("2026-10-31T22:59:00Z"))).toBe("2026-10-31");
  });

  it("builds inclusive bounds for an Algeria calendar-day range", () => {
    expect(algeriaRangeBounds({ from: "2026-11-01", to: "2026-11-30" })).toEqual({
      from: "2026-11-01T00:00:00+01:00",
      to: "2026-11-30T23:59:59.999999+01:00",
    });
  });
});
