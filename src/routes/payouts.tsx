import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from "@/hooks/use-language";
import { RequireAuth } from "@/components/require-auth";
import { ComingSoon } from "@/components/coming-soon";

function PayoutsPage() {
  const { t } = useLanguage();
  return <ComingSoon title={t.nav.payouts} />;
}

export const Route = createFileRoute("/payouts")({
  component: () => (
    <RequireAuth>
      <PayoutsPage />
    </RequireAuth>
  ),
  head: () => ({ meta: [{ title: "Payouts — COD YOU" }] }),
});
