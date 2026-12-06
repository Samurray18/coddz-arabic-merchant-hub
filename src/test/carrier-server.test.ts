import { describe, expect, it } from "vitest";
import {
  CARRIER_RATE_LIMIT_PER_MINUTE,
  carrierCorsHeaders,
  carrierErrorResponse,
  checkRateLimit,
  handleCarrierRequest,
  readJsonObject,
  requireUuid,
  writeCarrierLog,
} from "../../supabase/functions/_shared/carriers/server";
import { CarrierHttpError } from "../../supabase/functions/_shared/carriers/http";
import { CARRIER_MESSAGES } from "../../supabase/functions/_shared/carriers/messages";

const CORS = { "Access-Control-Allow-Origin": "*" };

describe("carrier server helpers", () => {
  it("validates store UUIDs and JSON bodies", async () => {
    expect(requireUuid("5c809fd6-dfca-4f72-a88a-10dd333339de")).toBe(
      "5c809fd6-dfca-4f72-a88a-10dd333339de",
    );
    expect(() => requireUuid("not-a-uuid")).toThrow(CARRIER_MESSAGES.invalidInput);

    const request = new Request("https://example.test/carrier", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ store_id: "s1" }),
    });
    expect(await readJsonObject(request)).toEqual({ store_id: "s1" });

    const arrayRequest = new Request("https://example.test/carrier", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "[]",
    });
    await expect(readJsonObject(arrayRequest)).rejects.toThrow(CARRIER_MESSAGES.invalidInput);
  });

  it("returns safe Arabic errors without leaking details", () => {
    const response = carrierErrorResponse(new CarrierHttpError(401, "unauthorized"), CORS);
    expect(response.status).toBe(401);
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");

    const leaked = carrierErrorResponse(new Error("secret-api-key/headers"), CORS);
    expect(leaked.status).toBe(500);
    expect(leaked.text()).resolves.not.toContain("secret-api-key");
  });

  it("uses a 30 per minute limit and handles CORS preflight", async () => {
    expect(CARRIER_RATE_LIMIT_PER_MINUTE).toBe(30);
    const response = await handleCarrierRequest(
      new Request("https://example.test/carrier", { method: "OPTIONS" }),
      "POST",
      async () => new Response("unused"),
    );
    expect(response.status).toBe(204);
  });

  it("never lets a carrier_logs failure mask the carrier result", async () => {
    const admin = {
      from: () => ({
        insert: () => Promise.resolve({ error: { message: "violates check constraint" } }),
      }),
    };
    await expect(
      writeCarrierLog(admin, {
        storeId: "5c809fd6-dfca-4f72-a88a-10dd333339de",
        carrier: "zrexpress",
        action: "connect",
        status: "error",
      }),
    ).resolves.toBeUndefined();
  });

  it("limits send/sync to 30 logged requests per minute", async () => {
    const queryAdmin = (count: number) => {
      const query: Record<string, unknown> = {
        select: () => query,
        eq: () => query,
        gte: () => Promise.resolve({ count, error: null }),
      };
      return { from: () => query };
    };
    const params = ["5c809fd6-dfca-4f72-a88a-10dd333339de", "zrexpress", "send"] as const;
    await expect(checkRateLimit(queryAdmin(29), ...params)).resolves.toBeUndefined();
    await expect(checkRateLimit(queryAdmin(30), ...params)).rejects.toThrow(
      CARRIER_MESSAGES.rateLimit,
    );
  });

  it("allows every header sent by the Supabase browser client", () => {
    const allowed =
      carrierCorsHeaders("http://localhost:5173")["Access-Control-Allow-Headers"] ?? "";
    for (const header of ["authorization", "x-client-info", "apikey", "content-type"]) {
      expect(allowed.toLowerCase()).toContain(header);
    }
    expect(carrierCorsHeaders("http://localhost:5173")["Access-Control-Allow-Origin"]).toBe(
      "http://localhost:5173",
    );
  });
});
