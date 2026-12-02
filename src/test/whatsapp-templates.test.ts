import { beforeEach, describe, expect, it } from "vitest";
import { TRANSLATIONS } from "@/lib/i18n";
import {
  readWhatsAppTemplates,
  renderWhatsAppTemplate,
  resetWhatsAppTemplate,
  templateKindForStatus,
  whatsappTemplatesStorageKey,
  writeWhatsAppTemplate,
} from "@/lib/whatsapp-templates";

describe("whatsapp template storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("scopes templates to the store", () => {
    writeWhatsAppTemplate("s1", "confirmation", "Hello {name}");
    writeWhatsAppTemplate("s2", "confirmation", "Bonjour {name}");

    expect(readWhatsAppTemplates("s1").confirmation).toBe("Hello {name}");
    expect(readWhatsAppTemplates("s2").confirmation).toBe("Bonjour {name}");
    expect(readWhatsAppTemplates("s3")).toEqual({});
    expect(whatsappTemplatesStorageKey("s1")).toBe("whatsapp_templates_s1");
  });

  it("clears an override when saved empty or reset", () => {
    writeWhatsAppTemplate("s1", "shipped", "On the way");
    expect(readWhatsAppTemplates("s1").shipped).toBe("On the way");

    writeWhatsAppTemplate("s1", "shipped", "   ");
    expect(readWhatsAppTemplates("s1").shipped).toBeUndefined();

    writeWhatsAppTemplate("s1", "delivered", "Delivered");
    resetWhatsAppTemplate("s1", "delivered");
    expect(readWhatsAppTemplates("s1").delivered).toBeUndefined();
  });

  it("ignores malformed stored data", () => {
    window.localStorage.setItem(whatsappTemplatesStorageKey("s1"), "not-json");
    expect(readWhatsAppTemplates("s1")).toEqual({});

    window.localStorage.setItem(
      whatsappTemplatesStorageKey("s1"),
      JSON.stringify({ confirmation: 42, shipped: "  " }),
    );
    expect(readWhatsAppTemplates("s1")).toEqual({});
  });
});

describe("whatsapp template rendering", () => {
  it("replaces known placeholders and leaves unknown braces untouched", () => {
    expect(
      renderWhatsAppTemplate(
        "Hi {name}, order {number} for {amount} to {wilaya} from {store}. {unknown}",
        {
          name: "Amina",
          number: "42",
          product: "Watch",
          amount: "4 500 DA",
          wilaya: "Alger",
          store: "Nour",
        },
      ),
    ).toBe("Hi Amina, order 42 for 4 500 DA to Alger from Nour. {unknown}");
  });

  it("picks the template that matches the order status", () => {
    expect(templateKindForStatus("new")).toBe("confirmation");
    expect(templateKindForStatus("confirmed")).toBe("confirmation");
    expect(templateKindForStatus("shipped")).toBe("shipped");
    expect(templateKindForStatus("delivered")).toBe("delivered");
    expect(templateKindForStatus("returned")).toBe("confirmation");
  });

  it("ships localized defaults for every template kind", () => {
    for (const lang of ["ar", "fr", "en"] as const) {
      const orders = TRANSLATIONS[lang].orders;
      expect(orders.whatsappTemplate).toContain("{name}");
      expect(orders.whatsappShippedTemplate).toContain("{name}");
      expect(orders.whatsappDeliveredTemplate).toContain("{name}");
    }
  });
});
