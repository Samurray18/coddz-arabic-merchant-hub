import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { jsonOk } from "../_shared/helpers.ts";
import { getCarrier, isKnownCarrier } from "../_shared/carriers/registry.ts";
import type { CarrierKey } from "../_shared/carriers/types.ts";
import { resolveTerritories } from "../_shared/carriers/zrexpress.ts";
import { CarrierHttpError } from "../_shared/carriers/http.ts";
import {
  authenticateStore,
  handleCarrierRequest,
  loadCarrierContext,
  readJsonObject,
  requireNonEmptyString,
} from "../_shared/carriers/server.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

Deno.serve((req) =>
  handleCarrierRequest(req, "POST", async (req, cors) => {
    const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
    const body = await readJsonObject(req);
    const auth = await authenticateStore(req, admin, body["store_id"]);
    const wilaya = requireNonEmptyString(body["wilaya"]);
    const communeRaw = body["commune"];
    const commune =
      communeRaw === undefined || communeRaw === null ? null : requireNonEmptyString(communeRaw);

    const carrierRaw = body["carrier"];
    const CARRIER: CarrierKey =
      typeof carrierRaw === "string" && isKnownCarrier(carrierRaw) ? carrierRaw : "zrexpress";
    const adapter = getCarrier(CARRIER);
    if (!adapter) throw new CarrierHttpError(0, "generic");
    const context = await loadCarrierContext(admin, auth.storeId, CARRIER);
    const territories = await adapter.listTerritories(context);
    const resolution = resolveTerritories(territories, wilaya, commune);
    const hubs = await adapter.listHubs(context, resolution.cityTerritoryId);

    return jsonOk({ territories, hubs, resolution }, 200, cors);
  }),
);
