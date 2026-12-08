// Pure Airtable mapping helpers (no network, unit-tested).
// Airtable API: https://api.airtable.com/v0 — personal access token Bearer,
// GET /meta/bases, GET /meta/bases/{baseId}/tables,
// GET /{baseId}/{tableId}?pageSize=100&offset=...

export interface AirtableField {
  id: string;
  name: string;
  type?: string;
}

export interface AirtableTable {
  id: string;
  name: string;
  primaryFieldId?: string;
  fields?: AirtableField[];
}

export interface AirtableRecord {
  id: string;
  fields: Record<string, unknown>;
}

export interface AirtableMapping {
  customerName?: string;
  phone?: string;
  wilaya?: string;
  commune?: string;
  address?: string;
  product?: string;
  quantity?: string;
  amount?: string;
  deliveryPrice?: string;
  notes?: string;
}

export type AirtableDestination = keyof AirtableMapping;

/**
 * True only for internal scheduled runs: the pg_cron job posts
 * `{ all: true }` with the service role key as the Bearer token.
 * Regular merchants always send a user JWT, so they stay single-store.
 */
export function isAutosyncRequest(
  authorizationHeader: string | null,
  serviceRoleKey: string,
  body: Record<string, unknown> | null | undefined,
): boolean {
  if (!body || body["all"] !== true) return false;
  if (!serviceRoleKey) return false;
  const bearer = (authorizationHeader ?? "").replace(/^Bearer\s+/i, "").trim();
  return bearer.length > 0 && bearer === serviceRoleKey;
}

function scalarString(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) {
    return value
      .map((v) =>
        v && typeof v === "object" && "name" in (v as Record<string, unknown>)
          ? String((v as Record<string, unknown>)["name"])
          : String(v),
      )
      .join(", ")
      .trim();
  }
  if (typeof value === "object") {
    const rec = value as Record<string, unknown>;
    if (typeof rec["name"] === "string") return rec["name"];
    if (typeof rec["label"] === "string") return rec["label"];
    return "";
  }
  return String(value).trim();
}

function scalarNumber(value: unknown): number {
  if (typeof value === "number") return value;
  const cleaned = scalarString(value).replace(/[^0-9.\-]/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function fieldValue(record: AirtableRecord, fieldName?: string): unknown {
  if (!fieldName) return undefined;
  return record.fields?.[fieldName];
}

/**
 * Map one Airtable record to an order-intake body accepted by
 * validateOrderBody: the mapped amount becomes the single item price
 * (quantity defaults to 1), so total = amount + delivery price.
 */
export function mapRecordToOrderBody(
  record: AirtableRecord,
  mapping: AirtableMapping,
): Record<string, unknown> {
  const quantity = mapping.quantity ? scalarNumber(fieldValue(record, mapping.quantity)) || 1 : 1;
  const body: Record<string, unknown> = {
    customer_name: scalarString(fieldValue(record, mapping.customerName)),
    phone: scalarString(fieldValue(record, mapping.phone)),
    wilaya: scalarString(fieldValue(record, mapping.wilaya)),
    items: [
      {
        name: scalarString(fieldValue(record, mapping.product)),
        quantity,
        price: scalarNumber(fieldValue(record, mapping.amount)),
      },
    ],
    external_id: record.id,
  };
  const commune = scalarString(fieldValue(record, mapping.commune));
  if (commune) body["commune"] = commune;
  const address = scalarString(fieldValue(record, mapping.address));
  if (address) body["address"] = address;
  const notes = scalarString(fieldValue(record, mapping.notes));
  if (notes) body["notes"] = notes;
  if (mapping.deliveryPrice) {
    body["delivery_price"] = scalarNumber(fieldValue(record, mapping.deliveryPrice));
  }
  return body;
}

function normalizeFieldName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const DESTINATION_HINTS: Record<AirtableDestination, string[]> = {
  customerName: ["customer", "client", "name", "fullname", "nom"],
  phone: ["phone", "tel", "mobile", "telephone"],
  wilaya: ["wilaya", "province", "state", "region"],
  commune: ["commune", "city", "town", "baladiya"],
  address: ["address", "adresse", "direction"],
  product: ["product", "item", "article", "produit"],
  quantity: ["quantity", "qty", "quantite", "count"],
  amount: ["amount", "total", "price", "cod", "prix", "montant"],
  deliveryPrice: ["delivery", "shipping", "livraison", "frais"],
  notes: ["note", "notes", "comment", "remarque"],
};

/** Guess a field mapping from Airtable field names (used to pre-select UI). */
export function guessAirtableMapping(fields: AirtableField[]): AirtableMapping {
  const mapping: AirtableMapping = {};
  const used = new Set<string>();
  for (const [dest, hints] of Object.entries(DESTINATION_HINTS) as Array<
    [AirtableDestination, string[]]
  >) {
    const match = fields.find(
      (f) => !used.has(f.name) && hints.some((h) => normalizeFieldName(f.name).includes(h)),
    );
    if (match) {
      mapping[dest] = match.name;
      used.add(match.name);
    }
  }
  return mapping;
}
