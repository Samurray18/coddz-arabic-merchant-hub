import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { jsonOk } from "../_shared/helpers.ts";
import { getCarrier } from "../_shared/carriers/registry.ts";
import { CARRIER_MESSAGES } from "../_shared/carriers/messages.ts";
import { safeCarrierError } from "../_shared/carriers/http.ts";
import {
  applyStatusUpdate,
  handleCarrierRequest,
  loadCarrierContext,
  requireUuid,
  webhookHeaders,
  writeCarrierLog,
} from "../_shared/carriers/server.ts";
import { CarrierHttpError } from "../_shared/carriers/http.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CARRIER = "zrexpress";

Deno.serve((req) =>
  handleCarrierRequest(
    req,
    "POST",
    async (req, cors) => {
      const storeId = requireUuid(new URL(req.url).searchParams.get("store_id"));
      const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
      const context = await loadCarrierContext(admin, storeId, CARRIER);
      const adapter = getCarrier(CARRIER);
      if (!adapter) throw new CarrierHttpError(0, "generic");

      const rawBody = await req.text();
      if (!rawBody) throw new CarrierHttpError(0, "invalidInput");
      const verified = await adapter.verifyWebhook(context, webhookHeaders(req), rawBody);
      if (!verified) {
        await writeCarrierLog(admin, {
          storeId,
          carrier: CARRIER,
          action: "webhook",
          status: "error",
          message: "invalid_signature",
        });
        throw new CarrierHttpError(401, "webhookInvalid");
      }

      const event = adapter.parseWebhook(rawBody);
      if (!event) {
        await writeCarrierLog(admin, {
          storeId,
          carrier: CARRIER,
          action: "webhook",
          status: "ignored",
          message: "unsupported_envelope",
        });
        return jsonOk(
          { ok: true, ignored: true, message: CARRIER_MESSAGES.webhookIgnored },
          200,
          cors,
        );
      }

      const svixId = req.headers.get("svix-id");
      if (svixId) {
        const { data: previous } = await admin
          .from("carrier_logs")
          .select("id")
          .eq("store_id", storeId)
          .eq("carrier", CARRIER)
          .eq("action", "webhook")
          .eq("message", `svix:${svixId}`)
          .limit(1);
        if (Array.isArray(previous) && previous.length > 0) {
          return jsonOk({ ok: true, duplicate: true }, 200, cors);
        }
      }

      let shipment: Record<string, unknown> | null = null;
      const { data: byProvider } = await admin
        .from("shipments")
        .select("*")
        .eq("store_id", storeId)
        .eq("carrier_key", CARRIER)
        .eq("provider_id", event.parcel.id)
        .maybeSingle();
      shipment = byProvider ?? null;

      if (!shipment && event.parcel.trackingNumber) {
        const { data: byTracking } = await admin
          .from("shipments")
          .select("*")
          .eq("store_id", storeId)
          .eq("carrier_key", CARRIER)
          .eq("tracking_number", event.parcel.trackingNumber)
          .maybeSingle();
        shipment = byTracking ?? null;
      }

      if (!shipment && event.parcel.externalId) {
        const { data: order } = await admin
          .from("orders")
          .select("id")
          .eq("store_id", storeId)
          .eq("external_order_id", event.parcel.externalId)
          .maybeSingle();
        if (order?.["id"]) {
          const { data: byOrder } = await admin
            .from("shipments")
            .select("*")
            .eq("store_id", storeId)
            .eq("carrier_key", CARRIER)
            .eq("order_id", order["id"])
            .maybeSingle();
          shipment = byOrder ?? null;
        }
      }

      if (!shipment) {
        return jsonOk(
          { ok: true, ignored: true, message: CARRIER_MESSAGES.webhookIgnored },
          200,
          cors,
        );
      }

      const mapping = adapter.mapStatus({
        stateRaw: event.parcel.stateRaw,
        situationRaw: event.parcel.situationRaw,
        isReturn: event.parcel.isReturn,
        eventType: event.eventType,
      });
      const syncedAt =
        event.occurredAt && !Number.isNaN(Date.parse(event.occurredAt))
          ? event.occurredAt
          : undefined;
      try {
        await applyStatusUpdate(admin, { storeId, shipment, mapping, syncedAt });
      } catch (error) {
        await writeCarrierLog(admin, {
          storeId,
          carrier: CARRIER,
          action: "webhook",
          status: "error",
          message: safeCarrierError(error),
          orderId: typeof shipment["order_id"] === "string" ? shipment["order_id"] : null,
        });
        throw error;
      }

      await writeCarrierLog(admin, {
        storeId,
        carrier: CARRIER,
        action: "webhook",
        status: "ok",
        message: svixId ? `svix:${svixId}` : null,
        orderId: typeof shipment["order_id"] === "string" ? shipment["order_id"] : null,
      });
      return jsonOk({ ok: true, mapping }, 200, cors);
    },
    { permissiveCors: true },
  ),
);
