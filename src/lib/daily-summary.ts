import { formatDA, formatDate, type Lang3 } from "./coddz";

export interface DailySummaryMetrics {
  totalOrders: number;
  confirmed: number;
  delivered: number;
  returned: number;
  revenue: number;
  netProfit: number;
  confirmRate: number;
}

export interface DailySummaryLabels {
  title: string;
  orders: string;
  confirmed: string;
  delivered: string;
  returned: string;
  revenue: string;
  netProfit: string;
  confirmRate: string;
  footer: string;
}

function statusCount(source: Record<string, unknown>, key: string): number {
  const value = Number(source[key] ?? 0);
  return Number.isFinite(value) ? value : 0;
}

/**
 * Turn the `get_dashboard_stats` payload into the numbers shown in the
 * shareable daily summary. Confirmed includes shipped and delivered orders so
 * it matches the confirmation rate used on the dashboard.
 */
export function dailySummaryMetrics(stats: unknown): DailySummaryMetrics {
  const payload = (stats ?? {}) as Record<string, unknown>;
  const counts = (payload["orders_by_status"] ?? {}) as Record<string, unknown>;
  const totalOrders = Math.max(0, Math.round(Number(payload["total_orders"] ?? 0) || 0));
  const confirmed =
    statusCount(counts, "confirmed") +
    statusCount(counts, "shipped") +
    statusCount(counts, "delivered");
  const delivered = statusCount(counts, "delivered");
  const returned = statusCount(counts, "returned") + statusCount(counts, "canceled");
  const revenue = Number(payload["revenue"] ?? 0) || 0;
  const netProfit = Number(payload["net_profit"] ?? 0) || 0;
  const confirmRate = totalOrders ? Math.round((confirmed / totalOrders) * 1000) / 10 : 0;

  return { totalOrders, confirmed, delivered, returned, revenue, netProfit, confirmRate };
}

export function buildDailySummaryText({
  storeName,
  date,
  lang,
  metrics,
  labels,
}: {
  storeName: string;
  date: Date;
  lang: Lang3;
  metrics: DailySummaryMetrics;
  labels: DailySummaryLabels;
}): string {
  const store = storeName.trim() || "COD YOU";
  const rows = [
    `${labels.orders}: ${metrics.totalOrders}`,
    `${labels.confirmed}: ${metrics.confirmed}`,
    `${labels.delivered}: ${metrics.delivered}`,
    `${labels.returned}: ${metrics.returned}`,
    `${labels.revenue}: ${formatDA(metrics.revenue, lang)}`,
    `${labels.netProfit}: ${formatDA(metrics.netProfit, lang)}`,
  ];

  return [
    `\u{1F4CA} ${labels.title} — ${store}`,
    `\u{1F4C5} ${formatDate(date, lang)}`,
    "",
    ...rows.map((row) => `\u2022 ${row}`),
    "",
    `\u2705 ${labels.confirmRate}: ${metrics.confirmRate.toFixed(1)}%`,
    "",
    labels.footer,
  ].join("\n");
}

/** Opens WhatsApp's contact picker with the summary pre-filled. */
export function buildDailySummaryWhatsAppLink(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
