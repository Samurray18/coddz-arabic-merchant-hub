# Codebase Concerns

**Analysis Date:** 2026-12-06

## Tech Debt

**Schema drift between migrations and generated types:**
- Issue: `src/integrations/supabase/types.ts` declares `api_keys`, `carrier_connections`, `carrier_credentials`, `carrier_logs`, `integration_secrets`, `integrations`, `intake_logs`, and RPCs `create_api_key`, `get_dashboard_daily_series`, `set_carrier_credentials`, `set_integration_secret`, but none of these tables or functions are created anywhere in `supabase/migrations/*.sql`.
- Files: `src/integrations/supabase/types.ts`, `supabase/migrations/`, `supabase/functions/carrier-*/`, `supabase/functions/ingest-*/`
- Impact: A fresh environment cannot be rebuilt from the repository. Local/staging databases will fail carrier and webhook features because their tables and RPCs are missing. Migrations are not a reliable source of truth for the live schema.
- Fix approach: Export the hosted schema into a baseline migration through Lovable, then add a CI check that regenerates types and diffs them against `src/integrations/supabase/types.ts`.

**Hardcoded Shopify Storefront token:**
- Issue: A Storefront access token literal is committed in `src/lib/shopify.tsx` (line 7) and sent as the `X-Shopify-Storefront-Access-Token` header (line ~179). The value is intentionally not reproduced here.
- Files: `src/lib/shopify.tsx`, `src/stores/cart-store.ts`
- Impact: The token is exposed to every visitor and lives in git history. It can be scraped for quota abuse or cross-store data access, and rotation requires a code change and redeploy.
- Fix approach: Rotate the token now, move the Storefront call behind an SSR/server function or edge function that injects the secret, and read it from environment configuration. Add a secret scan to CI.

**Untyped Supabase access:**
- Issue: Many calls use `(supabase as any).from(...)`, `(supabase as any).rpc(...)`, and `as any` row casts.
- Files: `src/hooks/use-data.ts`, `src/routes/dashboard.tsx`, `src/routes/health.tsx`, `src/routes/analytics.tsx`
- Impact: Column renames, RPC signature changes, and nullable-field changes surface at runtime instead of compile time, despite generated `Database` types being available.
- Fix approach: Type the client as `SupabaseClient<Database>` and remove the `as any` wrappers. Fix type errors incrementally by feature area.

**Oversized modules:**
- Issue: Several files carry too many responsibilities and are hard to navigate or test.
- Files: `src/lib/i18n.ts` (~3,993 lines), `src/routes/dashboard.tsx` (~1,420), `src/integrations/supabase/types.ts` (~1,186, generated), `src/components/signup-wizard.tsx` (~1,155), `src/routes/orders.tsx` (~1,144), `src/routes/integrations.tsx` (~976), `src/hooks/use-data.ts` (~781)
- Impact: Small changes require reading large files, merge conflicts are likely, and route-level tests must import from route modules.
- Fix approach: Split i18n by feature namespace, extract route sections into `src/components/`, and move query/mutation logic into focused hooks.

**Carrier catalog ahead of implementation:**
- Issue: `CARRIER_OPTIONS` in `src/lib/coddz.ts` lists eight carriers (Yalidine, ZR Express, DHD, Noest, Maystro, Procolis, Ecotrack, Guepex), but `supabase/functions/_shared/carriers/registry.ts` registers only `zrexpress`.
- Files: `src/lib/coddz.ts`, `supabase/functions/_shared/carriers/registry.ts`, `docs/carriers/`
- Impact: The UI advertises carriers that cannot be connected or dispatched; users can select a carrier that has no adapter.
- Fix approach: Gate the UI on `KNOWN_CARRIERS`, label unconnected carriers as coming soon, or implement adapters with docs before exposing them.

**Duplicated merchant setup flows:**
- Issue: `src/components/signup-wizard.tsx` (~1,155 lines) and `src/components/onboarding-wizard.tsx` (~711 lines) contain overlapping store/logo/wilaya setup logic and separate validation paths.
- Files: `src/components/signup-wizard.tsx`, `src/components/onboarding-wizard.tsx`, `src/lib/signup-draft.ts`, `src/lib/store-domain.ts`
- Impact: Fixes must be applied twice and the two flows can diverge in validation or persisted data.
- Fix approach: Extract shared fields/validation into reusable form components and a single schema, keeping only flow-specific steps separate.

**Lint/type safety gaps:**
- Issue: `@typescript-eslint/no-unused-vars` is off, `noUnusedLocals`/`noUnusedParameters` are off, and `@typescript-eslint/no-explicit-any` is not enabled.
- Files: `eslint.config.js`, `tsconfig.json`
- Impact: Dead code and `any` proliferation accumulate without CI friction.
- Fix approach: Turn on unused-variable checks (with `_` ignore patterns) and enable `no-explicit-any` as a warning before making it an error.

## Known Bugs

**`order_events.type` is inconsistent:**
- Symptoms: Status changes are written as `"status_change"` from the dashboard (`src/hooks/use-data.ts`), `"status"` from carrier sync (`supabase/functions/_shared/carriers/server.ts`), `"created"`, `"confirmation"`, and `"return"` elsewhere. Analytics only reads `type = "return"`.
- Files: `src/hooks/use-data.ts`, `supabase/functions/_shared/carriers/server.ts`, `src/routes/analytics.tsx`, `supabase/migrations/`
- Trigger: Deliver an order through the carrier webhook and compare the timeline/analytics with a manually updated order.
- Workaround: None; the data is already mixed.
- Fix approach: Define a `CHECK` constraint or enum for `order_events.type`, standardize on one vocabulary, and backfill existing rows.

**Carrier-driven returns are not recorded as return events:**
- Symptoms: `zrexpress.ts` can return `providerStatus: "returned"` with `returnPending: true`, but `server.ts` only updates `orders.flags.return_pending`; it does not insert a `type: "return"` event or set `status = "returned"`.
- Files: `supabase/functions/_shared/carriers/zrexpress.ts`, `supabase/functions/_shared/carriers/server.ts`, `src/routes/analytics.tsx`
- Trigger: Receive a ZR Express webhook that reports a returned parcel.
- Workaround: Staff manually mark the order as returned.
- Fix approach: Map `returned`/`returnPending` to an order status transition and write the matching `order_events` row inside the same operation.

**Update path logs a status change even when nothing changed:**
- Symptoms: `useSaveOrder` on an existing order always inserts `type: "status_change"` with `from_status: null` and `to_status` equal to the current status.
- Files: `src/hooks/use-data.ts` (`useSaveOrder`)
- Trigger: Edit any field on an existing order without changing its status.
- Workaround: None.
- Fix approach: Compare the previous status and only insert an event when it differs; populate the real `from_status`.

**Module-level `ownOrderIds` is process-global:**
- Symptoms: A 200-entry `Set` in `src/hooks/use-data.ts` tracks “orders created in this tab” across all stores and users in the same JavaScript context.
- Files: `src/hooks/use-data.ts` (`markOwnOrder`, `isOwnOrder`)
- Trigger: Switch stores/accounts in one tab without a full reload; old IDs remain until evicted.
- Workaround: Reload the page.
- Fix approach: Scope the set by `storeId`/`userId`, or keep ownership in the query cache keyed by store.

## Security Considerations

**Hardcoded Shopify credential:**
- Risk: Anyone can read the committed Storefront token from the bundle and use it against the store.
- Files: `src/lib/shopify.tsx`
- Current mitigation: Storefront tokens are read-only and scoped to Storefront API, which limits damage.
- Recommendations: Rotate immediately, proxy through the server, and add secret scanning to CI.

**Committed environment file:**
- Risk: `.env` exists in the repo root and is intentionally tracked for Lovable `VITE_*` build-time values (`.gitignore`). If a service-role or provider secret is ever added there, it becomes public.
- Files: `.env`, `.env.example`, `.gitignore`
- Current mitigation: Only publishable Supabase values are expected in `VITE_*` variables.
- Recommendations: Verify the file contains no service-role key, keep `.env.example` as the documented template, and enable GitHub secret scanning/push protection.

**Server-side secret storage is outside migrations:**
- Risk: `carrier_credentials`, `integration_secrets`, and `api_keys` hold store secrets but have no table/RLS definitions in `supabase/migrations/`. Their policies cannot be reviewed or reproduced here.
- Files: `src/integrations/supabase/types.ts`, `supabase/functions/_shared/carriers/server.ts`, `supabase/functions/ingest-*`
- Current mitigation: Edge functions use the service role; `redact.ts` masks credential-like keys in logs; carrier types state credentials are never returned to the browser.
- Recommendations: Add these tables and their RLS to migrations, confirm `authenticated`/`anon` have no direct select access, and consider encryption at rest for credential JSON.

**Edge-function rate limiting is partial:**
- Risk: Carrier functions enforce 30 requests/minute (`CARRIER_RATE_LIMIT_PER_MINUTE` in `supabase/functions/_shared/carriers/server.ts`), but intake webhooks rely on signature/API-key checks only.
- Files: `supabase/functions/carrier-*/`, `supabase/functions/ingest-*/`
- Current mitigation: HMAC/API-key authentication and `intake_logs`.
- Recommendations: Add per-API-key/IP throttling and body-size limits to intake endpoints.

**Anonymous demo rows:**
- Risk: Seed migrations insert sample orders/products with `store_id IS NULL`, and RLS exposes `store_id IS NULL` rows to `anon`.
- Files: `supabase/migrations/20261123173157_08fb20a2-a17d-4274-bbe6-9e6561617c46.sql`, `supabase/migrations/20261123173313_2c49c785-0dee-45d3-a733-e4fa1407c9dd.sql`
- Current mitigation: Data is synthetic demo content.
- Recommendations: Remove or clearly namespace demo rows before production data exists; avoid `anon` reads on business tables.

**CSV export:**
- Risk: Formula injection in exported customer data.
- Files: `src/lib/csv.ts`, `src/test/csv-security.test.ts`
- Current mitigation: Dedicated security tests cover sanitization; keep them passing when export columns change.
- Recommendations: Keep the escaping helper mandatory for every new export.

## Performance Bottlenecks

**Client-side full-table aggregation:**
- Problem: `useCustomers` pages through every order in `PAGE_SIZE = 50` batches and aggregates in the browser; `useAllOrders` can fetch the entire order history for analytics; dashboard fetches 30 days of orders plus multiple RPCs.
- Files: `src/hooks/use-data.ts` (`fetchAllOrderPages`, `useAllOrders`, `useCustomers`, `useDashboardOrders`), `src/routes/analytics.tsx`, `src/routes/dashboard.tsx`
- Cause: No server-side aggregate RPCs for customer/analytics views.
- Improvement path: Add store-scoped aggregate RPCs (following `get_dashboard_stats`) and return only the rows the UI renders.

**Broad realtime invalidation:**
- Problem: Any order change invalidates the whole `["orders", storeId]` prefix, refetching every loaded page and dependent analytics queries.
- Files: `src/components/realtime-provider.tsx`, `src/hooks/use-data.ts`
- Cause: Coarse query-key design.
- Improvement path: Invalidate the specific order key plus a lightweight summary key; debounce bursts of webhook-driven changes.

**Large translation bundle:**
- Problem: `src/lib/i18n.ts` ships all three languages (~4,000 lines) to every client.
- Files: `src/lib/i18n.ts`, `src/hooks/use-language.tsx`
- Cause: Single static bundle with no per-route splitting.
- Improvement path: Split bundles per language/namespace and load the active language lazily.

**Dashboard request fan-out:**
- Problem: The dashboard issues several `get_dashboard_stats` calls (all-time, today, previous period) plus `get_dashboard_daily_series` plus order queries.
- Files: `src/routes/dashboard.tsx`
- Cause: Each card/period computes its own stats request.
- Improvement path: Consolidate into one RPC that returns current/previous/daily aggregates.

## Fragile Areas

**Central data hook module:**
- Files: `src/hooks/use-data.ts`
- Why fragile: ~781 lines containing most reads/mutations; a query-key or mapper change affects many screens at once.
- Safe modification: Add a new focused hook instead of editing an existing one, run `src/test/use-data-hooks.test.tsx`, and keep `["orders", storeId]` prefix semantics intact.
- Test coverage: Strong for core hooks, but not for every mutation.

**Dashboard route as a test dependency:**
- Files: `src/routes/dashboard.tsx`, `src/test/dashboard-morning.test.tsx`
- Why fragile: Tests import UI components (`AttentionCard`, `PendingOrderCard`, `PeriodSelector`, `ChartRangeToggle`) directly from the route file, so extracting them breaks tests unless imports are updated.
- Safe modification: Move components to `src/components/` and re-export only if needed, updating both route and test.
- Test coverage: Dashboard calculators and some cards are covered; full route integration is not.

**Generated type drift:**
- Files: `src/integrations/supabase/types.ts`, `supabase/migrations/`
- Why fragile: Types are generated from the live schema, not from migrations; regeneration can silently add/remove fields that code assumes.
- Safe modification: Regenerate types after every schema change and run the full test suite.
- Test coverage: No schema/type parity test.

**Carrier status mapping:**
- Files: `supabase/functions/_shared/carriers/zrexpress.ts`, `supabase/functions/_shared/carriers/server.ts`
- Why fragile: Mapping depends on external provider status strings and can change when ZR Express changes its API.
- Safe modification: Update `docs/carriers/zrexpress.md` and `src/test/carrier-zrexpress.test.ts` together; add cases for new statuses.
- Test coverage: Adapter mapping is covered; end-to-end webhook-to-order updates are not.

**Multi-step writes without transactions:**
- Files: `src/hooks/use-data.ts` (`useSaveOrder`, `useReturnOrder`, `useCreateShipment`)
- Why fragile: Order + items + events are separate requests; a mid-sequence failure leaves partial state (some paths compensate, others only warn).
- Safe modification: Prefer RPCs for multi-row operations; if writing client-side, add compensating cleanup and tests for failure paths.
- Test coverage: Happy paths are tested; partial-failure behavior is not.

## Scaling Limits

**Order pagination and full scans:**
- Current capacity: 50 rows per page/fetch (`PAGE_SIZE` in `src/hooks/use-data.ts`).
- Limit: Customer/analytics screens become slow and memory-heavy once a store has thousands of orders; `fetchAllOrderPages` has no cap.
- Scaling path: Server-side aggregates, keyset pagination, and date-bounded queries.

**Synchronous edge functions:**
- Current capacity: Each carrier call runs inline in the request.
- Limit: Slow carrier responses can hit Supabase function timeouts; webhook retries may duplicate work.
- Scaling path: Queue carrier jobs, make handlers idempotent, and return quickly.

**Carrier request throttling:**
- Current capacity: 30 requests/minute per carrier helper (`supabase/functions/_shared/carriers/server.ts`).
- Limit: Bulk sync or high order volume will queue or fail.
- Scaling path: Batch endpoints where the carrier supports them and use a job runner.

**Realtime:**
- Current capacity: Store-scoped subscriptions per open tab.
- Limit: Many concurrent agents/tabs increase Postgres changes traffic and invalidation churn.
- Scaling path: Debounce invalidation, subscribe only to summary tables, and avoid refetching all pages.

## Dependencies at Risk

**Nitro beta:**
- Risk: `nitro` is pinned to `3.0.260603-beta`.
- Impact: Beta regressions can break the SSR build.
- Migration plan: Track Lovable's supported Nitro version and let `@lovable.dev/vite-tanstack-config` drive it.

**Very new build stack:**
- Risk: Vite `8.1.7`, React `^19.2.0`, Tailwind `^4.3.5`, and TanStack Router/Start/Router-Plugin are exact-pinned (`1.170.42`, `1.168.61`, `1.168.43`).
- Impact: Minor upgrades can require coordinated changes; third-party plugin compatibility may lag.
- Migration plan: Upgrade the TanStack trio together, use Lovable's config defaults, and keep `bun.lock` committed.

**Lovable build wrapper:**
- Risk: `@lovable.dev/vite-tanstack-config` owns SSR, Nitro, env injection, and plugin ordering.
- Impact: Replacing it or duplicating plugins breaks the build (documented in `vite.config.ts`).
- Migration plan: Prefer configuration passed through `defineConfig`; do not add duplicate plugins or SSR externals.

**Zod and react-hook-form are installed but barely used:**
- Risk: They add bundle/tooling surface while only shadcn's `form.tsx` references react-hook-form; Zod is unused in app code.
- Impact: Dead dependencies and inconsistent validation approaches.
- Migration plan: Either standardize new forms on them or remove them from `package.json`.

## Missing Critical Features

**Team invite acceptance:**
- Problem: `team_invites` supports create/list/cancel (`src/hooks/use-data.ts`) and has RLS, but there is no accept route, token, email, or RPC. `public.setup_merchant` creates a brand-new store and `owner` role for every signup.
- Blocks: Invited managers/agents/stock keepers cannot join an existing store; invitations never become memberships.
- Files: `src/routes/team.tsx`, `src/hooks/use-data.ts`, `supabase/migrations/20261123173157_...sql`, `supabase/migrations/20261124121521_...sql`

**Reproducible database schema:**
- Problem: Carrier/integration tables, API-key RPCs, and the daily-series RPC exist only in the generated types/live project.
- Blocks: Local development, disaster recovery, and review of RLS on secret-bearing tables.
- Files: `supabase/migrations/`, `src/integrations/supabase/types.ts`

**Storage bucket provisioning:**
- Problem: The app uploads to the `logos` bucket, but no migration creates the bucket or its policies.
- Blocks: Fresh environments fail logo/product uploads.
- Files: `src/components/onboarding-wizard.tsx`, `src/components/signup-wizard.tsx`, `src/routes/products.tsx`, `src/routes/health.tsx`

**Carrier integrations beyond ZR Express:**
- Problem: Seven advertised carriers have no adapter.
- Blocks: Merchants using those carriers cannot dispatch orders or receive tracking updates.
- Files: `src/lib/coddz.ts`, `supabase/functions/_shared/carriers/registry.ts`

**Server-side analytics aggregation:**
- Problem: Customer and analytics views aggregate in the browser.
- Blocks: Reliable performance at scale and consistent metrics across clients.
- Files: `src/hooks/use-data.ts`, `src/routes/analytics.tsx`

**Auth email template activation:**
- Problem: The HTML template is in the repo, but activation in the hosted Supabase dashboard is manual and separate from deploys.
- Blocks: New signups may not receive the branded confirmation email.
- Files: `supabase/templates/confirm-signup.html`, `docs/email-confirmation.md`

## Test Coverage Gaps

**RLS and role enforcement:**
- What's not tested: The full policy matrix for `owner`/`manager`/`agent`/`stock_keeper` across every table, including secret-bearing tables missing from migrations.
- Files: `supabase/migrations/`, `src/test/order-stock-sql.test.ts`, `src/test/stock-adjustment-sql.test.ts`
- Risk: A policy regression could expose another store's data without any failing test.
- Priority: High

**Carrier edge functions:**
- What's not tested: `carrier-connect`, `carrier-locations`, `carrier-send-order`, `carrier-sync`, `carrier-cancel` request flows and their database writes.
- Files: `supabase/functions/carrier-*/`, `src/test/carrier-server.test.ts`, `src/test/carrier-zrexpress.test.ts`
- Risk: Auth, role checks, credential loading, and shipment writes can break unnoticed.
- Priority: High

**Checkout and cart:**
- What's not tested: `src/routes/checkout.tsx`, `src/stores/cart-store.ts`, `src/hooks/use-cart-sync.ts`, and the Shopify GraphQL client.
- Files: `src/routes/checkout.tsx`, `src/stores/cart-store.ts`, `src/hooks/use-cart-sync.ts`, `src/lib/shopify.tsx`
- Risk: The public purchase path has no regression safety net.
- Priority: High

**Schema/type parity:**
- What's not tested: That generated types match migrations and the live project.
- Files: `src/integrations/supabase/types.ts`, `supabase/migrations/`
- Risk: Drift has already occurred and is invisible to CI.
- Priority: High

**Dashboard RPCs:**
- What's not tested: `get_dashboard_stats` and `get_dashboard_daily_series` SQL against real data ranges.
- Files: `supabase/migrations/`, `src/routes/dashboard.tsx`, `src/routes/analytics.tsx`
- Risk: KPI math can regress without a SQL-level test.
- Priority: Medium

**Webhook retry/idempotency:**
- What's not tested: Duplicate delivery of the same external order or carrier event.
- Files: `supabase/functions/ingest-*/`, `supabase/functions/carrier-webhook/`, `src/test/webhook-intake.test.ts`
- Risk: Duplicate orders or double stock movements under retries.
- Priority: Medium

**Localization parity:**
- What's not tested: That all three language bundles have identical nested keys.
- Files: `src/lib/i18n.ts`, `src/test/localized-route-copy.test.tsx`, `src/test/localized-display-in-pages.test.tsx`
- Risk: Missing translations silently fall back or render empty strings.
- Priority: Low

---

*Concerns audit: 2026-12-06*
