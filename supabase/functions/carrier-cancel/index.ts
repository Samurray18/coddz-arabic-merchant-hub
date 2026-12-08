import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { jsonOk } from "../_shared/helpers.ts";
import { getCarrier, isKnownCarrier } from "../_shared/carriers/registry.ts";
import type { CarrierKey } from "../_shared/carriers/types.ts";
import { CARRIER_MESSAGES } from "../_shared/carriers/messages.ts";
import { safeCarrierError } from "../_shared/carriers/http.ts";
import {
  authenticateStore,
  handleCarrierRequest,
  loadCarrierContext,
  readJsonObject,
  requireUuid,
  writeCarrierLog,
} from "../_shared/carriers/server.ts";
import { CarrierHttpError } from "../_shared/carriers/http.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

Deno.serve((req) =>
  handleCarrierRequest(req, "POST", async (req, cors) => {
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
    const body = await readJsonObject(req);
    const auth = await authenticateStore(req, admin, body["store_id"]);
    const shipmentId = requireUuid(body["shipment_id"] ?? body["shipmentId"]);

    const { data: shipment, error: shipmentError } = await admin
      .from("shipments")
      .select("*")
      .eq("id", shipmentId)
      .eq("store_id", auth.storeId)
      .maybeSingle();
    if (shipmentError || !shipment) throw new CarrierHttpError(0, "notFound");
    const carrierKeyRaw: unknown = shipment["carrier_key"];
    const CARRIER: CarrierKey =
      typeof carrierKeyRaw === "string" && isKnownCarrier(carrierKeyRaw)
        ? carrierKeyRaw
        : "zrexpress";
    const providerId = shipment["provider_id"];
    if (typeof providerId !== "string" || !providerId) {
      throw new CarrierHttpError(0, "trackingMissing");
    }

    const adapter = getCarrier(CARRIER);
    if (!adapter) throw new CarrierHttpError(0, "generic");
    const context = await loadCarrierContext(admin, auth.storeId, CARRIER);
    const orderId = typeof shipment["order_id"] === "string" ? shipment["order_id"] : null;

    try {
      await adapter.cancelParcel(context, providerId);
    } catch (error) {
      await writeCarrierLog(admin, {
        storeId: auth.storeId,
        carrier: CARRIER,
        action: "cancel",
        status: "error",
        message: safeCarrierError(error),
        orderId,
      });
      throw error;
    }

    const { error: updateError } = await admin
      .from("shipments")
      .update({
        status: "cancelled",
        provider_status: "cancelled",
        last_synced_at: new Date().toISOString(),
      })
      .eq("id", shipmentId)
      .eq("store_id", auth.storeId);
    if (updateError) throw new CarrierHttpError(0, "generic");

    await writeCarrierLog(admin, {
      storeId: auth.storeId,
      carrier: CARRIER,
      action: "cancel",
      status: "ok",
      orderId,
    });
    return jsonOk({ message: CARRIER_MESSAGES.cancelSuccess }, 200, cors);
  }),
);
