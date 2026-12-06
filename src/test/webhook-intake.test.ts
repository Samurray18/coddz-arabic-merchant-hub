import { describe, expect, it } from "vitest";
import { hmacSha256Base64 } from "../../supabase/functions/_shared/helpers";
import { handleShopifyWebhook } from "../../supabase/functions/ingest-shopify/handler";
import { handleWooCommerceWebhook } from "../../supabase/functions/ingest-woocommerce/handler";

const SECRET = "webhook-secret";

type Filters = Record<string, unknown>;

/** Minimal chainable Supabase stand-in that records created orders and intake logs. */
function createFakeAdmin(integrationType: "woocommerce" | "shopify") {
  const integration = {
    id: integrationType === "woocommerce" ? "int-woo" : "int-shopify",
    store_id: "store-1",
    status: "active",
    type: integrationType,
  };
  const createdOrders: any[] = [];
  const logs: any[] = [];

  const filterChain = (resultForFilters: (filters: Filters) => any) => {
    const filters: Filters = {};
    const chain: any = {
      select: () => chain,
      eq: (column: string, value: unknown) => {
        filters[column] = value;
        return chain;
      },
      in: (column: string, value: unknown) => {
        filters[column] = value;
        return chain;
      },
      gte: (column: string, value: unknown) => {
        filters[column] = value;
        return chain;
      },
      limit: () => chain,
      maybeSingle: async () => ({ data: resultForFilters(filters), error: null }),
      single: async () => ({ data: resultForFilters(filters), error: null }),
      then: (resolve: any, reject: any) =>
        Promise.resolve(resultForFilters(filters)).then(resolve, reject),
    };
    return chain;
  };

  const admin: any = {
    from(table: string) {
      if (table === "integrations") {
        return filterChain((filters) => {
          const matches = Object.entries(filters).every(
            ([key, value]) => (integration as any)[key] === value,
          );
          return matches ? integration : null;
        });
      }

      if (table === "integration_secrets") {
        return filterChain((filters) =>
          filters["integration_id"] === integration.id
            ? { integration_id: integration.id, webhook_secret: SECRET }
            : null,
        );
      }

      if (table === "intake_logs") {
        return {
          select: () => filterChain(() => ({ data: null, count: 0 })),
          insert: (row: any) => {
            logs.push({ ...row });
            return Promise.resolve({ error: null });
          },
        };
      }

      if (table === "blacklist") return filterChain(() => []);

      if (table === "orders") {
        return {
          select: (columns?: string, options?: any) => {
            const idempotencyLookup = String(columns ?? "").includes("number");
            return filterChain(() => {
              if (options?.head) return { data: null, count: 0 };
              return idempotencyLookup ? null : [];
            });
          },
          insert: (row: any) => {
            createdOrders.push({ ...row });
            const inserted = {
              id: `order-${createdOrders.length}`,
              number: `DZ-${1000 + createdOrders.length}`,
              status: "new",
            };
            return { select: () => ({ single: async () => ({ data: inserted, error: null }) }) };
          },
        };
      }

      if (table === "products") return filterChain(() => []);

      if (table === "order_items" || table === "order_events") {
        return { insert: () => Promise.resolve({ error: null }) };
      }

      throw new Error(`Unexpected table: ${table}`);
    },
  };

  return { admin, createdOrders, logs };
}

async function postWebhook(
  handler: (req: Request, admin: any) => Promise<Response>,
  integrationType: "woocommerce" | "shopify",
  admin: any,
  payload: unknown,
): Promise<Response> {
  const raw = JSON.stringify(payload);
  const signature = await hmacSha256Base64(SECRET, raw);
  const headers =
    integrationType === "woocommerce"
      ? { "x-wc-webhook-topic": "order.created", "x-wc-webhook-signature": signature }
      : { "x-shopify-topic": "orders/create", "x-shopify-hmac-sha256": signature };

  return handler(
    new Request(`https://example.test/webhook?store=store-1`, {
      method: "POST",
      headers,
      body: raw,
    }),
    admin,
  );
}

function wooCommercePayload(state: string) {
  return {
    id: 4242,
    billing: {
      first_name: "Amina",
      last_name: "Benziane",
      phone: "0551234567",
      state,
      city: "Alger Centre",
      address_1: "12 Rue des Martyrs",
      address_2: "",
    },
    shipping: {
      first_name: "",
      last_name: "",
      phone: "",
      state: "",
      city: "",
      address_1: "",
      address_2: "",
    },
    shipping_total: "500",
    line_items: [{ name: "Montre connectée", sku: "WATCH-1", quantity: 2, price: 4500 }],
    customer_note: "Livraison le matin",
  };
}

describe("WooCommerce order intake", () => {
  it.each([
    ["DZ-16", "Alger", false],
    ["DZ-01", "Adrar", false],
    ["DZ-49", "Timimoun", false],
    ["DZ-58", "El Meniaa", false],
    ["Algiers / الجزائر", "Alger", false],
    ["DZ-65", "DZ-65", true],
  ])("creates an order for billing state %s", async (state, wilaya, unverified) => {
    const { admin, createdOrders, logs } = createFakeAdmin("woocommerce");
    const response = await postWebhook(
      handleWooCommerceWebhook,
      "woocommerce",
      admin,
      wooCommercePayload(state),
    );

    expect(response.status).toBe(200);
    expect(createdOrders).toHaveLength(1);
    expect(createdOrders[0]).toMatchObject({
      customer_name: "Amina Benziane",
      phone: "0551234567",
      wilaya,
      flags: {
        blacklisted: false,
        duplicate: false,
        previous_returns: 0,
        wilaya_unverified: unverified,
      },
    });
    expect(logs.some((log) => log.status === "rejected")).toBe(false);

    if (unverified) {
      expect(
        logs.some(
          (log) =>
            log.status === "accepted" &&
            typeof log.error === "string" &&
            log.error.includes("Wilaya unverified") &&
            log.error.includes("DZ-65"),
        ),
      ).toBe(true);
    }
  });
});

describe("Shopify order intake", () => {
  it("uses billing fields when every shipping_address field is empty", async () => {
    const { admin, createdOrders, logs } = createFakeAdmin("shopify");
    const payload = {
      id: 9001,
      shipping_address: {
        first_name: "",
        last_name: "",
        phone: "",
        province: "",
        province_code: "",
        city: "",
        address1: "",
        address2: "",
      },
      billing_address: {
        first_name: "Fatima",
        last_name: "Haddad",
        phone: "+213661234567",
        province: "DZ-31",
        province_code: "",
        city: "Oran",
        address1: "1 Rue des Martyrs",
        address2: "Appt 4",
      },
      customer: {
        first_name: "",
        last_name: "",
        phone: "",
        email: "fatima@example.test",
      },
      line_items: [{ title: "Casque audio", sku: "CASQUE-1", quantity: 1, price: 3800 }],
      shipping_lines: [{ price: "500" }],
      note: "Appeler avant livraison",
    };

    const response = await postWebhook(handleShopifyWebhook, "shopify", admin, payload);

    expect(response.status).toBe(200);
    expect(createdOrders).toHaveLength(1);
    expect(createdOrders[0]).toMatchObject({
      customer_name: "Fatima Haddad",
      phone: "0661234567",
      wilaya: "Oran",
      flags: {
        blacklisted: false,
        duplicate: false,
        previous_returns: 0,
        wilaya_unverified: false,
      },
    });
    expect(logs.some((log) => log.status === "rejected")).toBe(false);
  });
});
