import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/hooks/use-language";
import type { Order } from "@/lib/domain";
import {
  AttentionCard,
  ChartRangeToggle,
  PendingOrderCard,
  PeriodSelector,
} from "@/routes/dashboard";
import type { AttentionItem, DashboardPeriod } from "@/lib/dashboard-morning";

function withLanguage(ui: React.ReactNode) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

function makeOrder(now: Date): Order {
  return {
    id: "order-1",
    store_id: "store-1",
    number: "1042",
    name: "سارة",
    phone: "0550000000",
    wilaya: "16",
    commune: "Alger",
    product: "ساعة ذكية",
    amount: 12500,
    status: "new",
    carrier: "zrexpress",
    date: "2026-11-30",
    created_at: new Date(now.getTime() - 45 * 60_000).toISOString(),
    source: "woocommerce",
    flags: { duplicate: true, previous_returns: 2 },
  };
}

describe("Morning dashboard", () => {
  it("greys out an attention card with an all-clear state at zero", () => {
    const item: AttentionItem = {
      key: "stock",
      count: 0,
      icon: "inventory_2",
      tone: "red",
      label: "منتجات قاربت على النفاد",
      actionLabel: "اطلب مخزونًا",
      to: "/inventory",
    };

    const { container } = withLanguage(<AttentionCard item={item} />);
    expect(screen.getAllByText("كل شيء تمام").length).toBeGreaterThan(0);
    expect(container.querySelector("article")).toHaveClass("opacity-70");
    expect(container.querySelector("article")).toHaveClass("bg-surface-container-low");
    expect(container.querySelector("[data-tone='red']")).not.toBeNull();
  });

  it("shows phone, source, warning chips, an amber age badge and all three actions", () => {
    const now = new Date("2026-11-30T12:00:00.000Z");
    const order = makeOrder(now);
    const onSend = vi.fn();

    withLanguage(<PendingOrderCard order={order} onSend={onSend} now={now} />);

    expect(screen.getByText("0550000000")).toHaveClass("font-mono");
    expect(screen.getByText("WooCommerce")).toBeInTheDocument();
    expect(screen.getByText("مكرر")).toBeInTheDocument();
    expect(screen.getByText("مرتجعات سابقة")).toBeInTheDocument();

    const age = screen.getByText(/منذ 45 دقيقة/);
    expect(age).toHaveClass("bg-warning-container");

    expect(screen.getByText("اتصال").closest("a")).toHaveAttribute("href", "tel:0550000000");
    expect(screen.getByText("واتساب").closest("a")).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/213550000000"),
    );

    fireEvent.click(screen.getByRole("button", { name: /تأكيد وإرسال/ }));
    expect(onSend).toHaveBeenCalledWith(order);
  });

  it("switches the top-bar period selection", () => {
    function Controlled() {
      const [period, setPeriod] = useState<DashboardPeriod>("today");
      return <PeriodSelector value={period} onChange={setPeriod} />;
    }

    withLanguage(<Controlled />);
    const today = screen.getByRole("button", { name: "اليوم" });
    const sevenDays = screen.getByRole("button", { name: "7 أيام" });
    expect(today).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(sevenDays);
    expect(sevenDays).toHaveAttribute("aria-pressed", "true");
    expect(today).toHaveAttribute("aria-pressed", "false");
  });

  it("switches the sales chart between 7 and 30 days", () => {
    function Controlled() {
      const [days, setDays] = useState<7 | 30>(30);
      return <ChartRangeToggle value={days} onChange={setDays} />;
    }

    withLanguage(<Controlled />);
    const sevenDays = screen.getByRole("button", { name: "7 أيام" });
    const thirtyDays = screen.getByRole("button", { name: "30 يومًا" });
    expect(thirtyDays).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(sevenDays);
    expect(sevenDays).toHaveAttribute("aria-pressed", "true");
    expect(thirtyDays).toHaveAttribute("aria-pressed", "false");
  });
});
