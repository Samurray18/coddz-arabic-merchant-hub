import { useCallback, useEffect, useState } from "react";
import {
  readWhatsAppTemplates,
  whatsappTemplatesStorageKey,
  type WhatsAppTemplates,
} from "@/lib/whatsapp-templates";

/**
 * Read the store's custom WhatsApp templates and keep them in sync with other
 * tabs. Call `refresh` after saving from the same tab.
 */
export function useWhatsAppTemplates(storeId: string | null) {
  const [templates, setTemplates] = useState<WhatsAppTemplates>(() =>
    readWhatsAppTemplates(storeId),
  );

  const refresh = useCallback(() => {
    setTemplates(readWhatsAppTemplates(storeId));
  }, [storeId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const key = whatsappTemplatesStorageKey(storeId);
    const handler = (event: StorageEvent) => {
      if (event.key === key) refresh();
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [storeId, refresh]);

  return { templates, refresh };
}
