import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { jsonOk } from "../_shared/helpers.ts";
import { getCarrier, isKnownCarrier } from "../_shared/carriers/registry.ts";
import type { CarrierKey } from "../_shared/carriers/types.ts";
import { CARRIER_MESSAGES } from "../_shared/carriers/messages.ts";
import { safeCarrierError } from "../_shared/carriers/http.ts";
import {
  authenticateStore,
  checkRateLimit,
  handleCarrierRequest,
  loadCarrierContext,
  readJsonObject,
  requireNonEmptyString,
  requireUuid,
  writeCarrierLog,
} from "../_shared/carriers/server.ts";
import { CarrierHttpError } from "../_shared/carriers/http.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

Deno.serve((req) =>
  handleCarrierRequest(req, "POST", async (req, cors) => {
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
    const body = await readJsonObject(req);
    const auth = await authenticateStore(req, admin, body["store_id"]);
    const orderId = requireUuid(body["order_id"]);
    const carrierRaw = body["carrier"];
    const CARRIER: CarrierKey =
      typeof carrierRaw === "string" && isKnownCarrier(carrierRaw) ? carrierRaw : "zrexpress";
    // ZR territory ids are UUIDs; dzship ids are codes/names (requireUuid would reject them).
    const isDzshipCarrier = CARRIER !== "zrexpress";
    const readTerritoryId = (value: unknown): string =>
      isDzshipCarrier ? requireNonEmptyString(value) : requireUuid(value);
    const cityTerritoryId = readTerritoryId(body["city_territory_id"] ?? body["cityTerritoryId"]);
    const districtTerritoryId = readTerritoryId(
      body["district_territory_id"] ?? body["districtTerritoryId"],
    );
    const hubIdRaw = body["hub_id"] ?? body["hubId"];
    const hubId = hubIdRaw === undefined || hubIdRaw === null ? null : readTerritoryId(hubIdRaw);

    const { data: order, error: orderError } = await admin
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .eq("store_id", auth.storeId)
      .maybeSingle();
    if (orderError || !order) throw new CarrierHttpError(0, "notFound");

    const { data: existing } = await admin
      .from("shipments")
      .select("*")
      .eq("store_id", auth.storeId)
      .eq("order_id", orderId)
      .eq("carrier_key", CARRIER)
      .maybeSingle();
    if (existing) {
      return jsonOk({ shipment: existing, alreadySent: true }, 200, cors);
    }

    await checkRateLimit(admin, auth.storeId, CARRIER, "send");

    const adapter = getCarrier(CARRIER);
    if (!adapter) throw new CarrierHttpError(0, "generic");
    const CARRIER_LABEL = adapter.displayName ?? CARRIER;
    const context = await loadCarrierContext(admin, auth.storeId, CARRIER);

    const { data: itemRows, error: itemError } = await admin
      .from("order_items")
      .select("name, price, quantity, product_id")
      .eq("order_id", orderId)
      .eq("store_id", auth.storeId);
    if (itemError) throw new CarrierHttpError(0, "generic");
    const items = (itemRows ?? []).map((row: any) => ({
      name: text(row["name"]),
      sku: null,
      quantity: Number(row["quantity"] ?? 0),
      price: Number(row["price"] ?? 0),
    }));
    if (items.length === 0) throw new CarrierHttpError(0, "invalidInput");

    const previousStatus = text(order["status"]) || null;
    let created;
    try {
      created = await adapter.createParcel(context, {
        orderId,
        orderNumber: text(order["number"]) || null,
        customerName: text(order["customer_name"]),
        phone: text(order["phone"]),
        wilaya: text(order["wilaya"]),
        commune: text(order["commune"]) || null,
        address: text(order["address"]) || null,
        deliveryType: text(order["delivery_type"]) === "desk" ? "desk" : "home",
        amount: Number(order["total"] ?? 0),
        items,
        cityTerritoryId,
        districtTerritoryId,
        hubId,
      });
    } catch (error) {
      await writeCarrierLog(admin, {
        storeId: auth.storeId,
        carrier: CARRIER,
        action: "send",
        status: "error",
        message: safeCarrierError(error),
        orderId,
      });
      throw error;
    }

    let labelUrl: string | null = null;
    if (created.trackingNumber) {
      try {
        labelUrl = await adapter.generateLabel(context, created.trackingNumber);
      } catch {
        // A label failure does not undo a successfully created parcel.
        await writeCarrierLog(admin, {
          storeId: auth.storeId,
          carrier: CARRIER,
          action: "label",
          status: "error",
          message: CARRIER_MESSAGES.labelFailed,
          orderId,
        });
      }
    }

    const shipmentRow: Record<string, unknown> = {
      store_id: auth.storeId,
      order_id: orderId,
      carrier: CARRIER_LABEL,
      carrier_key: CARRIER,
      cod_amount: Number(order["total"] ?? 0),
      collected: false,
      status: "created",
      provider_id: created.providerId,
      tracking_number: created.trackingNumber,
      provider_status: created.providerStatus,
      label_url: labelUrl,
    };
    const { data: shipment, error: shipmentError } = await admin
      .from("shipments")
      .insert(shipmentRow)
      .select("*")
      .single();
    if (shipmentError) throw new CarrierHttpError(0, "generic");

    const { error: updateError } = await admin
      .from("orders")
      .update({
        carrier: CARRIER_LABEL,
        tracking_number: created.trackingNumber,
        status: "shipped",
      })
      .eq("id", orderId)
      .eq("store_id", auth.storeId);
    if (updateError) throw new CarrierHttpError(0, "generic");
    if (previousStatus !== "shipped") {
      await admin.from("order_events").insert({
        store_id: auth.storeId,
        order_id: orderId,
        type: "status",
        from_status: previousStatus,
        to_status: "shipped",
        note: CARRIER_LABEL,
      });
    }

    await writeCarrierLog(admin, {
      storeId: auth.storeId,
      carrier: CARRIER,
      action: "send",
      status: "ok",
      orderId,
    });
    return jsonOk({ shipment, message: CARRIER_MESSAGES.sendSuccess }, 200, cors);
  }),
);
