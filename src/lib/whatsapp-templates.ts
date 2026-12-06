import type { OrderStatus } from "./coddz";

export const WHATSAPP_TEMPLATE_KINDS = ["confirmation", "shipped", "delivered"] as const;
export type WhatsAppTemplateKind = (typeof WHATSAPP_TEMPLATE_KINDS)[number];

export const WHATSAPP_TEMPLATE_PLACEHOLDERS = [
  "{name}",
  "{number}",
  "{product}",
  "{amount}",
  "{wilaya}",
  "{store}",
] as const;

export interface WhatsAppTemplateValues {
  name: string;
  number: string;
  product: string;
  amount: string;
  wilaya: string;
  store: string;
}

export type WhatsAppTemplates = Partial<Record<WhatsAppTemplateKind, string>>;

/** Templates are scoped to the store so two stores in one browser never mix. */
export function whatsappTemplatesStorageKey(storeId: string | null): string {
  return `whatsapp_templates_${storeId ?? "default"}`;
}

export function readWhatsAppTemplates(storeId: string | null): WhatsAppTemplates {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(whatsappTemplatesStorageKey(storeId));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const result: WhatsAppTemplates = {};
    for (const kind of WHATSAPP_TEMPLATE_KINDS) {
      const value = (parsed as Record<string, unknown>)[kind];
      if (typeof value === "string" && value.trim()) result[kind] = value;
    }
    return result;
  } catch {
    return {};
  }
}

function persist(storeId: string | null, templates: WhatsAppTemplates): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(whatsappTemplatesStorageKey(storeId), JSON.stringify(templates));
  } catch {
    // Ignore storage errors (private mode / quota / unavailable).
  }
}

/** Saving an empty template clears the override and restores the default. */
export function writeWhatsAppTemplate(
  storeId: string | null,
  kind: WhatsAppTemplateKind,
  value: string,
): void {
  const templates = readWhatsAppTemplates(storeId);
  const trimmed = value.trim();
  if (trimmed) templates[kind] = trimmed;
  else delete templates[kind];
  persist(storeId, templates);
}

export function resetWhatsAppTemplate(storeId: string | null, kind: WhatsAppTemplateKind): void {
  const templates = readWhatsAppTemplates(storeId);
  delete templates[kind];
  persist(storeId, templates);
}

/** Replace known placeholders and leave any unknown braces untouched. */
export function renderWhatsAppTemplate(template: string, values: WhatsAppTemplateValues): string {
  return template.replace(
    /\{(name|number|product|amount|wilaya|store)\}/g,
    (_match, key: keyof WhatsAppTemplateValues) => String(values[key] ?? ""),
  );
}

/** Confirmed orders use the confirmation message; shipped/delivered get their own. */
export function templateKindForStatus(status: OrderStatus): WhatsAppTemplateKind {
  if (status === "shipped") return "shipped";
  if (status === "delivered") return "delivered";
  return "confirmation";
}
