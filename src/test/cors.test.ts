import { afterEach, describe, expect, it, vi } from "vitest";
import {
  allowedOriginsFromEnv,
  corsHeaders,
  DEFAULT_ALLOWED_ORIGINS,
} from "../../supabase/functions/_shared/helpers";
import {
  carrierCorsHeaders,
  handleCarrierRequest,
} from "../../supabase/functions/_shared/carriers/server";

const LOVABLE = "https://codyou.lovable.app";
const LOCAL = "http://localhost:5173";
const EVIL = "https://evil.example.com";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("corsHeaders (restricted by default)", () => {
  it("reflects the default allowed origins", () => {
    expect(corsHeaders(LOVABLE)["Access-Control-Allow-Origin"]).toBe(LOVABLE);
    expect(corsHeaders(LOCAL)["Access-Control-Allow-Origin"]).toBe(LOCAL);
    expect(DEFAULT_ALLOWED_ORIGINS).toEqual([LOVABLE, LOCAL]);
  });

  it("omits ACAO for unlisted origins and missing origin", () => {
    expect(corsHeaders(EVIL)["Access-Control-Allow-Origin"]).toBeUndefined();
    expect(corsHeaders()["Access-Control-Allow-Origin"]).toBeUndefined();
    expect(corsHeaders(EVIL)["Access-Control-Allow-Origin"]).not.toBe("*");
  });

  it("honours ALLOWED_ORIGINS env overrides via Deno env", () => {
    vi.stubGlobal("Deno", {
      env: {
        get: (key: string) =>
          key === "ALLOWED_ORIGINS"
            ? "https://app.example.com, https://admin.example.com"
            : undefined,
      },
    });
    expect(corsHeaders("https://app.example.com")["Access-Control-Allow-Origin"]).toBe(
      "https://app.example.com",
    );
    expect(corsHeaders(LOVABLE)["Access-Control-Allow-Origin"]).toBeUndefined();
  });

  it("parses env lists and falls back to defaults", () => {
    expect(allowedOriginsFromEnv(" https://a.com ,https://b.com ")).toEqual([
      "https://a.com",
      "https://b.com",
    ]);
    expect(allowedOriginsFromEnv("")).toEqual(DEFAULT_ALLOWED_ORIGINS);
    expect(allowedOriginsFromEnv(undefined)).toEqual(DEFAULT_ALLOWED_ORIGINS);
  });

  it("supports wildcard suffix origins like *.lovable.app (previews)", () => {
    expect(
      corsHeaders("https://preview--x.lovable.app", { allowedOrigins: ["*.lovable.app"] })[
        "Access-Control-Allow-Origin"
      ],
    ).toBe("https://preview--x.lovable.app");
    expect(
      corsHeaders("https://evil-lovable.app", { allowedOrigins: ["*.lovable.app"] })[
        "Access-Control-Allow-Origin"
      ],
    ).toBeUndefined();
  });

  it("permissive mode (ingest/webhooks) reflects any origin, * when absent", () => {
    expect(corsHeaders(EVIL, { permissive: true })["Access-Control-Allow-Origin"]).toBe(EVIL);
    expect(corsHeaders(undefined, { permissive: true })["Access-Control-Allow-Origin"]).toBe("*");
  });
});

describe("carrier CORS", () => {
  it("carrierCorsHeaders is restricted unless permissive", () => {
    expect(carrierCorsHeaders(EVIL)["Access-Control-Allow-Origin"]).toBeUndefined();
    expect(carrierCorsHeaders(LOVABLE)["Access-Control-Allow-Origin"]).toBe(LOVABLE);
    expect(carrierCorsHeaders(EVIL, { permissive: true })["Access-Control-Allow-Origin"]).toBe(
      EVIL,
    );
    expect(carrierCorsHeaders(LOVABLE)["Access-Control-Allow-Headers"]).toContain(
      "X-Carrier-Store-Id",
    );
  });

  it("handleCarrierRequest preflight omits ACAO for evil origins by default", async () => {
    const req = new Request("https://fn.example.com/carrier-sync", {
      method: "OPTIONS",
      headers: { origin: EVIL },
    });
    const handler = vi.fn(async () => new Response("ok"));
    const res = await handleCarrierRequest(req, "POST", handler);
    expect(res.status).toBe(204);
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
    expect(handler).not.toHaveBeenCalled();
  });

  it("handleCarrierRequest with permissiveCors reflects any origin (webhook)", async () => {
    const req = new Request("https://fn.example.com/carrier-webhook", {
      method: "OPTIONS",
      headers: { origin: EVIL },
    });
    const res = await handleCarrierRequest(
      req,
      "POST",
      vi.fn(async () => new Response("ok")),
      { permissiveCors: true },
    );
    expect(res.headers.get("access-control-allow-origin")).toBe(EVIL);
  });
});
