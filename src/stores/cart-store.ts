import { create } from "zustand";
import { persist } from "zustand/middleware";
import { probeCart } from "@/lib/shopify";

interface CartState {
  cartId: string | null;
  checkoutUrl: string | null;
  syncCart: () => Promise<void>;
  resetCart: () => void;
}

/** Keeps the saved Shopify cart in sync with the remote cart state. */
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartId: null,
      checkoutUrl: null,
      syncCart: async () => {
        const cartId = get().cartId;
        if (!cartId) return;

        try {
          const probe = await probeCart(cartId);
          if (probe.status === "missing") {
            set({ cartId: null, checkoutUrl: null });
          }
        } catch {
          // Keep the local cart when Shopify cannot be reached.
        }
      },
      resetCart: () => set({ cartId: null, checkoutUrl: null }),
    }),
    { name: "codyou-shopify-cart" },
  ),
);
