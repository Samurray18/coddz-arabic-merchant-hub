import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { jsonOk } from "../_shared/helpers.ts";
import { getCarrier } from "../_shared/carriers/registry.ts";
import { CARRIER_MESSAGES } from "../_shared/carriers/messages.ts";
import {
  authenticateStore,
  handleCarrierRequest,
  readJsonObject,
  requireNonEmptyString,
  requireUuid,
  writeCarrierLog,
} from "../_shared/carriers/server.ts";
import { CarrierHttpError } from "../_shared/carriers/http.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CARRIER = "zrexpress";

Deno.serve((req) =>
  handleCarrierRequest(req, "POST", async (req, cors) => {
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
    const body = await readJsonObject(req);
    const auth = await authenticateStore(req, admin, body["store_id"] ??
      req.headers.get("x-carrier-store-id"));

    // The connect form validates this before making any API call; repeat server-side.
    const apiKey = requireNonEmptyString(body["api_key"] ?? body["apiKey"]);
    const tenantId = requireUuid(body["tenant_id"] ?? body["tenantId"]);

    const adapter = getCarrier(CARRIER);
    if (!adapter) throw new CarrierHttpError(0, "generic");
    const credentials = { apiKey, tenantId };
    const test = await adapter.testConnection({ credentials });
    if (!test.ok) {
      await writeCarrierLog(admin, {
        storeId: auth.storeId,
        carrier: CARRIER,
        action: "connect",
        status: "error",
        message: test.message,
      });
      return new Response(JSON.stringify({ error: test.message }), {
        status: 502,
        headers: { "Content-Type": "application/json", ...cors },
      });
    }

    const webhookUrl = new URL(`${SUPABASE_URL}/functions/v1/carrier-webhook`);
    webhookUrl.searchParams.set("store_id", auth.storeId);
    const webhook = await adapter.ensureWebhook({ credentials }, webhookUrl.toString());

    // set_carrier_credentials checks auth.uid()/store role, so the caller's JWT must be
    // forwarded as Authorization while the service-role key remains the apikey.
    const caller = createClient(SUPABASE_URL, SERVICE_ROLE, {
      global: { headers: { Authorization: `Bearer ${auth.accessToken}` } },
    });
    const { error: rpcError } = await caller.rpc("set_carrier_credentials", {
      p_store_id: auth.storeId,
      p_carrier: CARRIER,
      p_credentials: {
        apiKey,
        tenantId,
        webhookSecret: webhook.secret,
        webhookEndpointId: webhook.endpointId,
      },
      p_settings: {},
    });
    if (rpcError) throw new CarrierHttpError(0, "generic");

    // Remote carrier_connections_status_check allows active/paused/error only.
    const { error: updateError } = await admin
      .from("carrier_connections")
      .update({
        status: "active",
        last_checked_at: new Date().toISOString(),
        last_error: null,
      })
      .eq("store_id", auth.storeId)
      .eq("carrier", CARRIER);
    if (updateError) throw new CarrierHttpError(0, "generic");

    await writeCarrierLog(admin, {
      storeId: auth.storeId,
      carrier: CARRIER,
      action: "connect",
      status: "ok",
    });
    return jsonOk({ ok: true, message: CARRIER_MESSAGES.connectSuccess }, 200, cors);
  }),
);
