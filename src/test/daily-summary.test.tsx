import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DailySummaryDialog } from "@/components/daily-summary";
import { formatDA } from "@/lib/coddz";
import { TRANSLATIONS } from "@/lib/i18n";
import {
  buildDailySummaryText,
  buildDailySummaryWhatsAppLink,
  dailySummaryMetrics,
} from "@/lib/daily-summary";

const stats = {
  total_orders: 20,
  revenue: 125000,
  net_profit: 40000,
  orders_by_status: {
    new: 5,
    confirmed: 6,
    shipped: 3,
    delivered: 5,
    returned: 1,
    canceled: 0,
  },
};

const date = new Date(2026, 11, 2, 10, 0, 0);

describe("daily summary metrics", () => {
  it("derives merchant-facing totals from dashboard stats", () => {
    expect(dailySummaryMetrics(stats)).toEqual({
      totalOrders: 20,
      confirmed: 14,
      delivered: 5,
      returned: 1,
      revenue: 125000,
      netProfit: 40000,
      confirmRate: 70,
    });
  });

  it("returns zeros for an empty or missing payload", () => {
    expect(dailySummaryMetrics(null)).toEqual({
      totalOrders: 0,
      confirmed: 0,
      delivered: 0,
      returned: 0,
      revenue: 0,
      netProfit: 0,
      confirmRate: 0,
    });
  });
});

describe("daily summary text", () => {
  const labels = TRANSLATIONS.en.dashboard.dailySummary;

  it("builds a shareable summary with store, numbers and rates", () => {
    const text = buildDailySummaryText({
      storeName: "  Test Store  ",
      date,
      lang: "en",
      metrics: dailySummaryMetrics(stats),
      labels,
    });

    expect(text).toContain("Daily summary — Test Store");
    expect(text).toContain("Orders: 20");
    expect(text).toContain("Confirmed: 14");
    expect(text).toContain("Delivered: 5");
    expect(text).toContain("Returns: 1");
    expect(text).toContain(`Revenue: ${formatDA(125000, "en")}`);
    expect(text).toContain(`Net profit: ${formatDA(40000, "en")}`);
    expect(text).toContain("Confirmation rate: 70.0%");
    expect(text).toContain(labels.footer);
  });

  it("falls back to the brand name when the store name is blank", () => {
    const text = buildDailySummaryText({
      storeName: "   ",
      date,
      lang: "en",
      metrics: dailySummaryMetrics(stats),
      labels,
    });

    expect(text).toContain("Daily summary — COD YOU");
  });

  it("encodes the summary for WhatsApp", () => {
    const link = buildDailySummaryWhatsAppLink("line 1\nline 2");
    expect(link.startsWith("https://wa.me/?text=")).toBe(true);
    expect(decodeURIComponent(link.slice("https://wa.me/?text=".length))).toBe("line 1\nline 2");
  });
});

describe("daily summary dialog", () => {
  it("shows today's numbers and a WhatsApp share link", () => {
    const onClose = vi.fn();
    render(
      <DailySummaryDialog
        open
        onClose={onClose}
        storeName="Test Store"
        date={date}
        lang="en"
        stats={stats}
        loading={false}
        copy={TRANSLATIONS.en.dashboard.dailySummary}
      />,
    );

    expect(screen.getByRole("heading", { name: "Daily summary" })).toBeInTheDocument();
    expect(screen.getByText("20")).toBeInTheDocument();
    expect(screen.getByText("14")).toBeInTheDocument();
    expect(screen.getByText("70.0%")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /Share on WhatsApp/ });
    expect(link.getAttribute("href")).toContain("https://wa.me/?text=");

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("has the same daily summary copy keys in every language", () => {
    const enKeys = Object.keys(TRANSLATIONS.en.dashboard.dailySummary).sort();
    expect(Object.keys(TRANSLATIONS.ar.dashboard.dailySummary).sort()).toEqual(enKeys);
    expect(Object.keys(TRANSLATIONS.fr.dashboard.dailySummary).sort()).toEqual(enKeys);
  });
});
