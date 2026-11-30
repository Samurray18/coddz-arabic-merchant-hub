import { useEffect } from "react";
import { useCartStore } from "@/stores/cart-store";

/**
 * Loads the saved cart on mount and re-checks it with Shopify whenever the tab
 * becomes visible again, so a finished checkout does not leave stale items.
 */
export function useCartSync() {
  const syncCart = useCartStore((state) => state.syncCart);

  useEffect(() => {
    void Promise.resolve(useCartStore.persist?.rehydrate()).then(() => syncCart());

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") void syncCart();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [syncCart]);
}
