import { describe, expect, it } from "vitest";
import {
  guessAirtableMapping,
  isAutosyncRequest,
  mapRecordToOrderBody,
} from "../../supabase/functions/_shared/airtable";

const mapping = {
  customerName: "Customer Name",
  phone: "Phone",
  wilaya: "Wilaya",
  commune: "Commune",
  address: "Address",
  product: "Product",
  quantity: "Qty",
  amount: "Amount",
  deliveryPrice: "Delivery",
  notes: "Notes",
};

describe("mapRecordToOrderBody", () => {
  it("maps a full Airtable record to an intake body", () => {
    const body = mapRecordToOrderBody(
      {
        id: "rec123",
        fields: {
          "Customer Name": "Sara Benali",
          Phone: "0661234567",
          Wilaya: "31 - Oran",
          Commune: "Oran",
          Address: "Cite des Jardins",
          Product: "Robe",
          Qty: 2,
          Amount: "3900 DA",
          Delivery: 500,
          Notes: "Call after 17h",
        },
      },
      mapping,
    );
    expect(body).toMatchObject({
      customer_name: "Sara Benali",
      phone: "0661234567",
      wilaya: "31 - Oran",
      commune: "Oran",
      address: "Cite des Jardins",
      delivery_price: 500,
      notes: "Call after 17h",
      external_id: "rec123",
      items: [{ name: "Robe", quantity: 2, price: 3900 }],
    });
  });

  it("defaults quantity to 1 and omits empty optionals", () => {
    const body = mapRecordToOrderBody(
      {
        id: "rec9",
        fields: {
          "Customer Name": "Amine",
          Phone: "0551234567",
          Wilaya: "16",
          Product: "Sneakers",
          Amount: 4500,
        },
      },
      mapping,
    );
    expect(body["items"]).toEqual([{ name: "Sneakers", quantity: 1, price: 4500 }]);
    expect(body["commune"]).toBeUndefined();
    expect(body["delivery_price"]).toBe(0);
  });

  it("joins array field values (multi-selects/linked records)", () => {
    const body = mapRecordToOrderBody(
      {
        id: "rec3",
        fields: {
          "Customer Name": [{ name: "Linked Person" }],
          Phone: "0551234567",
          Wilaya: "Alger",
          Product: ["Sneakers", "Socks"],
          Amount: 1000,
        },
      },
      mapping,
    );
    expect(body["customer_name"]).toBe("Linked Person");
    expect(body["items"]).toMatchObject([{ name: "Sneakers, Socks" }]);
  });
});

describe("guessAirtableMapping", () => {
  it("guesses fields by name hints (EN/FR mixed)", () => {
    const guessed = guessAirtableMapping([
      { id: "f1", name: "Client" },
      { id: "f2", name: "Téléphone" },
      { id: "f3", name: "Wilaya" },
      { id: "f4", name: "Commune" },
      { id: "f5", name: "Produit" },
      { id: "f6", name: "Montant COD" },
      { id: "f7", name: "Random" },
    ]);
    expect(guessed.customerName).toBe("Client");
    expect(guessed.phone).toBe("Téléphone");
    expect(guessed.wilaya).toBe("Wilaya");
    expect(guessed.commune).toBe("Commune");
    expect(guessed.product).toBe("Produit");
    expect(guessed.amount).toBe("Montant COD");
  });
});

describe("isAutosyncRequest", () => {
  const KEY = "service-role-jwt";

  it("accepts the scheduled bulk run (service role + all: true)", () => {
    expect(isAutosyncRequest(`Bearer ${KEY}`, KEY, { all: true })).toBe(true);
  });

  it("rejects a merchant JWT even with all: true", () => {
    expect(isAutosyncRequest("Bearer user-jwt", KEY, { all: true })).toBe(false);
  });

  it("rejects the service key without the all flag (single-store path)", () => {
    expect(isAutosyncRequest(`Bearer ${KEY}`, KEY, { store_id: "x" })).toBe(false);
    expect(isAutosyncRequest(`Bearer ${KEY}`, KEY, {})).toBe(false);
  });

  it("rejects a missing or malformed authorization header", () => {
    expect(isAutosyncRequest(null, KEY, { all: true })).toBe(false);
    expect(isAutosyncRequest("", KEY, { all: true })).toBe(false);
    expect(isAutosyncRequest(`Bearer ${KEY}x`, KEY, { all: true })).toBe(false);
  });

  it("never matches when the service key is not configured", () => {
    expect(isAutosyncRequest(`Bearer ${KEY}`, "", { all: true })).toBe(false);
  });

  it("is case-insensitive on the Bearer scheme and trims whitespace", () => {
    expect(isAutosyncRequest(`bearer  ${KEY}  `, KEY, { all: true })).toBe(true);
  });
});
