import { renderHook, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

const mocks = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: mocks }));
vi.mock("@/lib/auth-context", () => ({ useAuth: () => ({ storeId: "store-1" }) }));
import { useAdjustStock } from "@/hooks/use-data";

beforeEach(() => {
  vi.clearAllMocks();
});

function setup() {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  const invalidate = vi.spyOn(client, "invalidateQueries");
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return { ...renderHook(() => useAdjustStock(), { wrapper }), invalidate };
}

it("passes the existing RPC arguments and never duplicates the stock history entry", async () => {
  mocks.rpc.mockResolvedValue({ data: 8, error: null });
  const { result, invalidate } = setup();
  await act(async () => {
    expect(
      await result.current.mutateAsync({ productId: "product-1", delta: 3, reason: "restock" }),
    ).toBe(8);
  });
  expect(mocks.rpc).toHaveBeenCalledExactlyOnceWith("adjust_stock", {
    p_product_id: "product-1",
    p_change: 3,
    p_reason: "restock",
  });
  expect(mocks.from).not.toHaveBeenCalled();
  expect(invalidate).toHaveBeenCalledWith({ queryKey: ["products", "store-1"] });
  expect(invalidate).toHaveBeenCalledWith({ queryKey: ["stock_movements", "store-1"] });
});

it("propagates negative-stock rejection without recording a movement", async () => {
  const error = { code: "22003", message: "Stock cannot go negative" };
  mocks.rpc.mockResolvedValue({ data: null, error });
  const { result, invalidate } = setup();
  await act(async () => {
    await expect(
      result.current.mutateAsync({ productId: "product-1", delta: -6, reason: "correction" }),
    ).rejects.toEqual(error);
  });
  expect(mocks.from).not.toHaveBeenCalled();
  expect(invalidate).not.toHaveBeenCalled();
});
