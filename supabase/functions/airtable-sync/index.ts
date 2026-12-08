import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createOrder, jsonOk, validateOrderBody } from "../_shared/helpers.ts";
import { mapRecordToOrderBody, type AirtableMapping } from "../_shared/airtable.ts";
import {
  authenticateStore,
  handleCarrierRequest,
  loadCarrierContext,
  readJsonObject,
  writeCarrierLog,
} from "../_shared/carriers/server.ts";
import { CarrierHttpError, safeCarrierError } from "../_shared/carriers/http.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CARRIER = "airtable";
const SOURCE = "airtable";
const AIRTABLE_BASE = "https://api.airtable.com/v0";
const MAX_RECORDS = 5000;

Deno.serve((req) =>
  handleCarrierRequest(req, "POST", async (req, cors) => {
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
    const body = await readJsonObject(req);
    const auth = await authenticateStore(
      req,
      admin,
      body["store_id"] ?? req.headers.get("x-carrier-store-id"),
    );
    const context = await loadCarrierContext(admin, auth.storeId, CARRIER);
    const token = String(context.credentials["token"] ?? "").trim();
    if (!token) throw new CarrierHttpError(0, "noCredentials");
    const baseId = String(context.settings["baseId"] ?? "");
    const tableId = String(context.settings["tableId"] ?? "");
    const mapping = (context.settings["mapping"] ?? {}) as AirtableMapping;
    if (!baseId || !tableId) throw new CarrierHttpError(0, "invalidInput");

    let created = 0;
    let duplicates = 0;
    let failed = 0;
    const errors: string[] = [];

    try {
      let offset: string | undefined;
      let fetched = 0;
      do {
        const params = new URLSearchParams({ pageSize: "100" });
        if (offset) params.set("offset", offset);
        const res = await fetch(
          `${AIRTABLE_BASE}/${encodeURIComponent(baseId)}/${encodeURIComponent(tableId)}?${params}`,
          { headers: { Authorization: `Bearer ${token}`, accept: "application/json" } },
        );
        if (res.status === 401 || res.status === 403) {
          throw new CarrierHttpError(res.status, "authFailed");
        }
        if (!res.ok) throw new CarrierHttpError(res.status, "generic");
        const data: any = await res.json().catch(() => null);
        const records: any[] = Array.isArray(data?.records) ? data.records : [];
        offset = typeof data?.offset === "string" ? data.offset : undefined;

        for (const record of records) {
          if (fetched >= MAX_RECORDS) break;
          fetched += 1;
          const orderBody = mapRecordToOrderBody(record, mapping);
          const validation = validateOrderBody(orderBody, {
            allowUnverifiedWilaya: true,
          });
          if (!validation.ok) {
            failed += 1;
            if (errors.length < 5) errors.push(`${record.id}: ${validation.message}`);
            continue;
          }
          try {
            const result = await createOrder(
              admin,
              auth.storeId,
              validation.order,
              SOURCE,
              validation.externalId ?? record.id,
              record,
            );
            if (result.duplicate) duplicates += 1;
            else created += 1;
          } catch (e) {
            failed += 1;
            if (errors.length < 5) {
              errors.push(`${record.id}: ${safeCarrierError(e)}`);
            }
          }
        }
      } while (offset && fetched < MAX_RECORDS);

      await writeCarrierLog(admin, {
        storeId: auth.storeId,
        carrier: CARRIER,
        action: "sync",
        status: "ok",
      });
      return jsonOk({ created, duplicates, failed, fetched, errors }, 200, cors);
    } catch (error) {
      await writeCarrierLog(admin, {
        storeId: auth.storeId,
        carrier: CARRIER,
        action: "sync",
        status: "error",
        message: safeCarrierError(error),
      });
      throw error;
    }
  }),
);
