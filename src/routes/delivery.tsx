import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { RequireAuth } from "@/components/require-auth";
import { DashboardShell } from "@/components/dashboard-shell";
import { useModalA11y } from "@/hooks/use-modal-a11y";
import { CarrierTile } from "@/components/carrier-logo";
import { Money } from "@/components/money";
import { isUuid } from "@/lib/utils";
import { functionErrorMessage } from "@/lib/carrier-errors";

export const Route = createFileRoute("/delivery")({
  component: () => (
    <RequireAuth>
      <DeliveryPage />
    </RequireAuth>
  ),
  head: () => ({ meta: [{ title: "Delivery — COD YOU" }] }),
});

const ZR_CARRIER = "zrexpress";
const ZR_NAME = "ZR Express";

const CARRIERS = [
  { name: "Yalidine" },
  { name: ZR_NAME },
  { name: "DHD" },
  { name: "Noest" },
  { name: "Maystro" },
  { name: "Procolis" },
  { name: "Ecotrack" },
  { name: "Guepex" },
];

const fieldClass =
  "w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-accent focus:outline-none";

function DeliveryPage() {
  const { t } = useLanguage();
  const { storeId } = useAuth();
  const queryClient = useQueryClient();
  const { data: shipments = [] } = useQuery({
    queryKey: ["shipments", storeId],
    enabled: !!storeId,
    queryFn: async () => {
      const all: any[] = [];
      let offset = 0;
      const pageSize = 500;
      for (;;) {
        const { data, error } = await (supabase as any)
          .from("shipments")
          .select("*")
          .eq("store_id", storeId!)
          .order("created_at", { ascending: false })
          .range(offset, offset + pageSize - 1);
        if (error) throw error;
        const rows = data ?? [];
        all.push(...rows);
        if (rows.length < pageSize) break;
        offset += rows.length;
      }
      return all;
    },
  });
  const { data: connected = [] } = useQuery({
    queryKey: ["store_carriers", storeId],
    enabled: !!storeId,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("store_delivery_companies")
        .select("company")
        .eq("store_id", storeId!);
      if (error) throw error;
      return (data ?? []).map((r: any) => String(r.company).toLowerCase());
    },
  });
  const { data: zrConnection } = useQuery({
    queryKey: ["zr_connection", storeId],
    enabled: !!storeId,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("carrier_connections")
        .select("status")
        .eq("store_id", storeId!)
        .eq("carrier", ZR_CARRIER)
        .maybeSingle();
      if (error) throw error;
      return data as { status: string } | null;
    },
  });

  const [connectOpen, setConnectOpen] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [tenantId, setTenantId] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const connect = useMutation({
    mutationFn: async (credentials: { apiKey: string; tenantId: string }) => {
      const { data, error } = await supabase.functions.invoke("carrier-connect", {
        body: {
          store_id: storeId,
          api_key: credentials.apiKey,
          tenant_id: credentials.tenantId,
        },
      });
      if (error) throw error;
      return data;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["zr_connection", storeId] }),
        queryClient.invalidateQueries({ queryKey: ["store_carriers", storeId] }),
      ]);
      setApiKey("");
      setTenantId("");
      setFormError(null);
      setConnectOpen(false);
      toast.success(t.delivery.connectSuccess);
    },
    onError: async (error) => {
      setFormError(
        await functionErrorMessage(error, {
          fallback: t.delivery.connectFailed,
          unauthorized: t.delivery.connectUnauthorized,
          network: t.delivery.connectNetwork,
        }),
      );
    },
  });

  const isConnected = (name: string) => connected.includes(name.toLowerCase());

  const closeConnect = () => {
    if (connect.isPending) return;
    setConnectOpen(false);
    setApiKey("");
    setTenantId("");
    setFormError(null);
  };
  const connectDialogRef = useModalA11y<HTMLFormElement>(connectOpen, closeConnect);

  const submitConnect = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!storeId) return;
    if (!apiKey.trim()) {
      setFormError(t.delivery.apiKeyRequired);
      return;
    }
    if (!isUuid(tenantId)) {
      setFormError(t.delivery.invalidTenant);
      return;
    }
    setFormError(null);
    connect.mutate({ apiKey: apiKey.trim(), tenantId: tenantId.trim() });
  };

  const statsFor = (name: string) => {
    const rows = (shipments as any[]).filter(
      (s) => String(s.carrier).toLowerCase() === name.toLowerCase(),
    );
    const total = rows.length;
    const delivered = rows.filter((s) => s.status === "delivered" || s.collected === true).length;
    const rate = total ? Math.round((delivered / total) * 100) : 0;
    const collectedAmount = rows
      .filter((s) => s.collected === true)
      .reduce((sum, s) => sum + Number(s.cod_amount ?? 0), 0);
    const pendingAmount = rows
      .filter((s) => s.collected !== true && s.status !== "returned" && s.status !== "canceled")
      .reduce((sum, s) => sum + Number(s.cod_amount ?? 0), 0);
    const returned = rows.filter((s) => s.status === "returned").length;
    return { total, rate, collectedAmount, pendingAmount, returned };
  };

  const reconciliation = CARRIERS.map((c) => ({ name: c.name, ...statsFor(c.name) })).filter(
    (r) => r.total > 0,
  );
  const reconTotals = reconciliation.reduce(
    (acc, r) => ({
      collectedAmount: acc.collectedAmount + r.collectedAmount,
      pendingAmount: acc.pendingAmount + r.pendingAmount,
      returned: acc.returned + r.returned,
    }),
    { collectedAmount: 0, pendingAmount: 0, returned: 0 },
  );

  const rates = CARRIERS.map((c) => ({ ...c, ...statsFor(c.name) }));
  const activeRates = rates.filter((r) => r.total > 0);
  const avgRate = activeRates.length
    ? (activeRates.reduce((s, r) => s + r.rate, 0) / activeRates.length).toFixed(1)
    : "0.0";

  const hasData = (shipments as any[]).length > 0;
  const zrConnected = zrConnection?.status === "active";

  return (
    <DashboardShell>
      <div className="flex flex-col gap-gutter-xl">
        <section className="flex flex-col gap-gutter-md rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-title-lg text-on-surface">{t.delivery.subtitle}</h2>
              <p className="font-body text-label-md text-on-surface-variant">
                {t.delivery.successRate}
              </p>
            </div>
            <span className="rounded-full bg-accent-container px-3 py-1 font-headline text-label-md tabular-nums text-on-accent-container">
              {t.delivery.avg} {avgRate}%
            </span>
          </div>

          {!hasData ? (
            <p className="py-6 text-center font-body text-body-md text-on-surface-variant">
              {t.delivery.noData}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <div
                className="grid min-w-[640px] grid-cols-8 items-end gap-gutter-md pt-4"
                style={{ height: "9rem" }}
              >
                {rates.map((r) => (
                  <div key={r.name} className="flex h-full flex-col items-center justify-end gap-2">
                    <span className="font-mono text-label-sm tabular-nums text-on-surface-variant">
                      {r.total ? `${r.rate}%` : "—"}
                    </span>
                    <div
                      className={`w-full rounded-t-md ${r.total ? "bg-primary" : "bg-surface-container-low"}`}
                      style={{ height: r.total ? `${Math.max(r.rate, 4)}%` : "4%" }}
                    />
                    <span className="font-mono text-label-sm text-on-surface">{r.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {hasData && (
          <section className="overflow-x-auto rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm">
            <h2 className="font-headline text-title-lg text-on-surface">{t.shipments.cod}</h2>
            <table className="mt-4 w-full min-w-[560px] border-collapse text-start">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant">
                  <th className="px-3 py-2 text-start font-body text-label-md">
                    {t.shipments.carrier}
                  </th>
                  <th className="px-3 py-2 text-start font-body text-label-md">
                    {t.shipments.codCollected}
                  </th>
                  <th className="px-3 py-2 text-start font-body text-label-md">
                    {t.shipments.pending}
                  </th>
                  <th className="px-3 py-2 text-start font-body text-label-md">
                    {t.shipments.returned}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {reconciliation.map((r) => (
                  <tr key={r.name}>
                    <td className="px-3 py-2.5 font-headline text-label-md text-on-surface">
                      {r.name}
                    </td>
                    <td className="px-3 py-2.5 font-body text-label-md text-on-surface">
                      <Money value={r.collectedAmount} />
                    </td>
                    <td className="px-3 py-2.5 font-body text-label-md text-on-surface">
                      <Money value={r.pendingAmount} />
                    </td>
                    <td className="px-3 py-2.5 font-body text-label-md tabular-nums text-on-surface">
                      {r.returned}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-outline-variant font-headline">
                  <td className="px-3 py-2.5 text-label-md text-on-surface">{t.orders.total}</td>
                  <td className="px-3 py-2.5 text-label-md text-on-surface">
                    <Money value={reconTotals.collectedAmount} />
                  </td>
                  <td className="px-3 py-2.5 text-label-md text-on-surface">
                    <Money value={reconTotals.pendingAmount} />
                  </td>
                  <td className="px-3 py-2.5 text-label-md tabular-nums text-on-surface">
                    {reconTotals.returned}
                  </td>
                </tr>
              </tbody>
            </table>
          </section>
        )}

        <section className="grid grid-cols-2 gap-gutter-lg sm:grid-cols-3 lg:grid-cols-4 items-stretch">
          {CARRIERS.map((c) => {
            const { total, rate } = statsFor(c.name);
            const live = c.name === ZR_NAME ? zrConnected : isConnected(c.name);
            return (
              <article
                key={c.name}
                className="flex h-full flex-col justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <CarrierTile carrier={c.name} size="md" alt="" />
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-body text-label-sm ${
                      live
                        ? "bg-success-container text-on-success-container"
                        : "bg-surface-container-low text-on-surface-variant"
                    }`}
                  >
                    {live ? t.delivery.connected : t.delivery.ready}
                  </span>
                </div>
                <div>
                  <h3 className="font-headline text-title-md text-on-surface">{c.name}</h3>
                  <div className="flex items-end justify-between gap-2">
                    <p className="font-body text-label-sm tabular-nums text-on-surface-variant">
                      {total > 0
                        ? t.delivery.shipmentRate
                            .replace("{count}", String(total))
                            .replace("{rate}", String(rate))
                        : t.delivery.noShipments}
                    </p>
                    {c.name === ZR_NAME && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormError(null);
                          setConnectOpen(true);
                        }}
                        className="shrink-0 rounded-md bg-primary px-3 py-1.5 font-headline text-label-sm text-on-primary transition-colors hover:bg-success disabled:opacity-60"
                      >
                        {zrConnected ? t.delivery.reconnect : t.delivery.connect}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      {connectOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeConnect();
          }}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="zr-connect-title"
            onSubmit={submitConnect}
            ref={connectDialogRef}
            tabIndex={-1}
            className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-lg outline-none"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="zr-connect-title" className="font-headline text-title-lg text-on-surface">
                  {t.delivery.connectTitle}
                </h2>
                <p className="mt-1 font-body text-body-md text-on-surface-variant">
                  {t.delivery.connectHint}
                </p>
              </div>
              <button
                type="button"
                aria-label={t.delivery.close}
                onClick={closeConnect}
                disabled={connect.isPending}
                className="text-2xl leading-none text-on-surface-variant hover:text-on-surface disabled:opacity-50"
              >
                ×
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-headline text-label-md text-on-surface">
                  {t.delivery.apiKey}
                </span>
                <input
                  type="password"
                  autoComplete="off"
                  dir="ltr"
                  value={apiKey}
                  onChange={(event) => setApiKey(event.target.value)}
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-headline text-label-md text-on-surface">
                  {t.delivery.tenantId}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  autoComplete="off"
                  placeholder="00000000-0000-4000-8000-000000000000"
                  value={tenantId}
                  onChange={(event) => setTenantId(event.target.value)}
                  className={`${fieldClass} font-mono text-mono-md`}
                />
              </label>
              {formError && (
                <p role="alert" className="font-body text-body-md text-error">
                  {formError}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={closeConnect}
                disabled={connect.isPending}
                className="rounded-md border border-outline-variant px-4 py-2 font-headline text-label-md text-on-surface-variant hover:bg-surface-container-low disabled:opacity-60"
              >
                {t.delivery.close}
              </button>
              <button
                type="submit"
                disabled={connect.isPending}
                className="rounded-md bg-primary px-5 py-2 font-headline text-label-md text-on-primary transition-colors hover:bg-success disabled:opacity-60"
              >
                {connect.isPending ? t.delivery.connecting : t.delivery.connectSave}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
