<!-- refreshed: 2026-12-06 -->
# Architecture

**Analysis Date:** 2026-12-06

## System Overview

```text
+--------------------------------------------------------------------------+
|                          Browser / Route UI                              |
|  src/routes/*.tsx   src/components/*.tsx   src/components/ui/*           |
|  Root layout & providers: src/routes/__root.tsx                          |
+--------------------------------------------------------------------------+
        |                    |                        |
        v                    v                        v
+------------------+  +-------------------+  +----------------------------+
| Server state     |  | Client state      |  | Pure domain / copy         |
| TanStack Query   |  | Zustand + Context |  | src/lib/*.ts               |
| src/hooks/*.ts   |  | src/stores/*      |  | domain, kpi, i18n, coddz   |
+------------------+  +-------------------+  +----------------------------+
        |
        v
+--------------------------------------------------------------------------+
| Supabase client (browser, anon/publishable key + RLS)                    |
| src/integrations/supabase/client.ts   src/integrations/supabase/types.ts |
+--------------------------------------------------------------------------+
        |                                    ^
        v                                    |
+---------------------------------+   +------------------------------------+
| Supabase Postgres               |   | Supabase Edge Functions (Deno)     |
| RLS + triggers + RPCs           |   | supabase/functions/*               |
| supabase/migrations/*.sql       |   | carrier adapters, webhook intake   |
+---------------------------------+   +------------------------------------+
                                             |
                                             v
                                  +------------------------------------+
                                  | External services                  |
                                  | ZR Express, Shopify, WooCommerce,  |
                                  | Resend SMTP (via Supabase Auth)    |
                                  +------------------------------------+
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Root route | App shell, `<Outlet />`, auth listener, providers, global error UI | `src/routes/__root.tsx` |
| Router factory | Per-request `QueryClient`, router context, default error component | `src/router.tsx` |
| SSR server entry | Request handling, CSRF and error middleware, SSR error wrapper | `src/server.ts` |
| Start entry | TanStack Start bootstrap | `src/start.ts` |
| Auth provider | Session, profile/store/role loading, sign-out teardown | `src/lib/auth-context.ts` |
| Route guard | Redirects unauthenticated users and waits for store hydration | `src/components/require-auth.tsx` |
| Dashboard shell | Responsive sidebar/header navigation shared by dashboard pages | `src/components/dashboard-shell.tsx` |
| Data hooks | All Supabase reads/mutations, query keys, pagination, invalidation | `src/hooks/use-data.ts` |
| Realtime bridge | Subscribes to store-scoped Postgres changes and invalidates queries | `src/components/realtime-provider.tsx` |
| Domain mappers | Row-to-model and model-to-payload translation | `src/lib/domain.ts` |
| Brand/constants | Brand strings, statuses, carrier catalog, 58 wilayas, formatters | `src/lib/coddz.ts` |
| i18n | Arabic/French/English translation bundles and lookup | `src/lib/i18n.ts`, `src/hooks/use-language.tsx` |
| Carrier adapter | ZR Express HTTP operations and response mapping | `supabase/functions/_shared/carriers/zrexpress.ts` |
| Carrier registry | Resolves a carrier key to an adapter; only `zrexpress` is wired | `supabase/functions/_shared/carriers/registry.ts` |
| Webhook intake | Authenticates and persists external orders | `supabase/functions/ingest-*/` |

## Pattern Overview

**Overall:** File-based TanStack Start SSR app with a thin route/UI layer, TanStack Query data hooks, and Postgres-enforced multi-tenant authorization. Edge functions handle all trusted third-party calls.

**Key Characteristics:**
- Every business table is scoped by `store_id`; authorization is enforced by RLS, not by UI checks.
- Routes own page composition; reusable behavior lives in `src/hooks/` and pure logic in `src/lib/`.
- Browser code talks directly to Supabase with the publishable key; service-role access exists only inside edge functions.
- Server-state is cached in TanStack Query and invalidated by mutations plus Supabase Realtime.
- A single auth subscription in `src/routes/__root.tsx` owns session transitions.
- Generated artifacts (`src/routeTree.gen.ts`, `src/integrations/supabase/types.ts`) are not hand-edited.

## Layers

**Presentation / Routes:**
- Purpose: Render pages, compose components, read route state
- Location: `src/routes/`, `src/components/`
- Contains: Route components, dialogs, charts, shadcn/ui primitives, illustrations
- Depends on: Data hooks, auth/language contexts, `src/lib/*` helpers
- Used by: The router and `src/routes/__root.tsx`

**Client State & Data Access:**
- Purpose: Fetch, cache, mutate, and invalidate server data
- Location: `src/hooks/use-data.ts`, `src/hooks/use-whatsapp-templates.ts`, `src/hooks/use-cart-sync.ts`, `src/stores/cart-store.ts`
- Contains: Query/mutation hooks, query keys, cart store, local-storage-backed preferences
- Depends on: `src/integrations/supabase/client.ts`, `src/lib/domain.ts`, `src/lib/utils.ts`
- Used by: Route components and dashboards

**Domain / Shared Logic:**
- Purpose: Pure, browser-safe business rules and formatting
- Location: `src/lib/` (`coddz.ts`, `domain.ts`, `kpi.ts`, `dashboard-morning.ts`, `daily-summary.ts`, `team.ts`, `csv.ts`, `preferences.ts`, `i18n.ts`, `utils.ts`)
- Contains: Constants, mappers, calculators, date/currency formatters, translations
- Depends on: Only other `src/lib/` modules and small utilities
- Used by: Hooks, routes, components, tests

**Integration Adapters:**
- Purpose: Isolate external clients and generated types
- Location: `src/integrations/supabase/`, `src/lib/shopify.tsx`
- Contains: Supabase browser/server clients, auth middleware, preview auth storage, DB types, Shopify GraphQL client
- Depends on: Environment configuration in `src/lib/supabase-env.ts`
- Used by: Hooks, cart store, SSR middleware

**Backend Edge Functions:**
- Purpose: Trusted operations requiring service-role access or secret verification
- Location: `supabase/functions/`
- Contains: Intake functions, carrier functions, shared helpers/adapters
- Depends on: Supabase service role, carrier APIs, HMAC/Svix verification
- Used by: External webhooks and authenticated dashboard actions

**Database:**
- Purpose: Persist data and enforce tenant/role rules
- Location: `supabase/migrations/*.sql`, typed surface in `src/integrations/supabase/types.ts`
- Contains: Tables, RLS policies, role helpers, stock triggers, order numbering, dashboard RPCs
- Depends on: Supabase Postgres
- Used by: Client queries/RPCs and edge functions

## Data Flow

### Primary Request Path (authenticated dashboard)

1. Browser requests a route; TanStack Start renders through `src/server.ts` and `src/router.tsx`.
2. `src/routes/__root.tsx` mounts `AuthProvider`, `LanguageProvider`, and realtime/query providers around `<Outlet />`.
3. `src/components/require-auth.tsx` waits for `user` and `storeId`; unauthenticated users are redirected to `/auth`.
4. The route calls hooks from `src/hooks/use-data.ts` (for example `useDashboardOrders`, `useProducts`).
5. The hook issues a Supabase select/RPC with the browser client; Postgres RLS filters rows by store membership.
6. Rows are mapped by `rowToOrder` / `rowToProduct` in `src/lib/domain.ts` and cached under keys such as `["orders", storeId]`.
7. Components render; mutations invalidate those keys, and `src/components/realtime-provider.tsx` invalidates them again on Postgres changes.

### Order Write Path

1. A route dialog calls `useSaveOrder` / `useUpdateOrder` from `src/hooks/use-data.ts`.
2. The mutation writes `orders`, replaces/inserts `order_items`, and appends `order_events` (`created`, `status_change`, `confirmation`, `return`).
3. Database triggers generate per-store order numbers (`public.generate_order_number`) and synchronize stock on status changes (`public.sync_order_stock_on_status_change`).
4. On success the hook invalidates `["orders", storeId]`, `["dashboard_stats", storeId]`, and related keys.
5. Realtime broadcasts the change to other tabs, which invalidate through `src/components/realtime-provider.tsx`.

### Webhook Ingestion Path

1. An external platform POSTs to `supabase/functions/ingest-order`, `ingest-shopify`, or `ingest-woocommerce`.
2. The function verifies the API key or HMAC signature and resolves the target store (`supabase/functions/_shared/helpers.ts`).
3. The payload is validated/normalized, then inserted with the service-role client into `orders` / `order_items`, with an audit row in `intake_logs`.
4. Database triggers assign the order number and adjust stock as status changes.
5. The merchant dashboard sees the order through normal query/realtime refresh.

### Carrier Dispatch Path

1. A merchant confirms/sends an order from the dashboard (`src/components/send-order-dialog.tsx`).
2. The browser calls `carrier-send-order` with the user JWT (`verify_jwt = true`).
3. The function authenticates the store and role, loads credentials from `carrier_credentials`, and resolves the adapter via `supabase/functions/_shared/carriers/registry.ts`.
4. The ZR Express adapter creates the parcel, the function writes `shipments`, `orders.tracking_number`, and a redacted `carrier_logs` row.
5. Status updates return through `carrier-webhook`, authenticated with Svix HMAC.

### Public Checkout Path

1. `src/routes/checkout.tsx` renders the storefront checkout.
2. `src/stores/cart-store.ts` manages cart state in Zustand and syncs via `src/hooks/use-cart-sync.ts`.
3. `probeCart` in `src/lib/shopify.tsx` calls the Shopify Storefront GraphQL API for product/variant data.
4. Completed orders are submitted to the merchant through the intake API or dashboard flow.

**State Management:**
- Server state: TanStack Query with store-scoped keys; per-request `QueryClient` on the server (`src/router.tsx`).
- Client state: React Context for auth and language; Zustand for cart; `localStorage` for preferences, drafts, templates, and remembered email.
- Authorization state: derived from `src/lib/auth-context.ts` and enforced in Postgres.

## Key Abstractions

**Domain Models and Mappers:**
- Purpose: Keep UI models stable while database columns evolve
- Examples: `src/lib/domain.ts`, `src/integrations/supabase/types.ts`
- Pattern: `rowToOrder` / `orderToPayload` / `rowToProduct` / `productToPayload`

**Store Scope:**
- Purpose: Represent the active tenant for every query and mutation
- Examples: `src/lib/auth-context.ts`, `src/hooks/use-data.ts`
- Pattern: Hooks read `storeId` from auth and always filter/insert with `store_id`; RLS provides the real boundary

**Carrier Adapter:**
- Purpose: Normalize carrier-specific HTTP and payloads behind one interface
- Examples: `supabase/functions/_shared/carriers/types.ts`, `zrexpress.ts`, `registry.ts`
- Pattern: `CarrierAdapter` implemented per carrier; registry returns `null` for unsupported keys

**Translation Bundle:**
- Purpose: Trilingual copy (`ar`, `fr`, `en`) with a typed structure
- Examples: `src/lib/i18n.ts`, `src/hooks/use-language.tsx`
- Pattern: Nested bundle objects plus `getStoredT()` for non-React code

**Order Event Log:**
- Purpose: Append-only audit trail for status changes, confirmations, and returns
- Examples: `src/hooks/use-data.ts`, `public.order_events`
- Pattern: Every meaningful order mutation inserts an event row; analytics reads `type = "return"`

## Entry Points

**Browser / SPA:**
- Location: `src/routes/__root.tsx` and `src/routes/index.tsx`
- Triggers: Any navigation; route files auto-register through `src/routeTree.gen.ts`
- Responsibilities: Providers, auth bootstrap, layout, error/not-found UI

**SSR Server:**
- Location: `src/server.ts`
- Triggers: Incoming HTTP requests during SSR
- Responsibilities: CSRF checks, error middleware, SSR error recovery via `src/lib/error-capture.ts`

**Router:**
- Location: `src/router.tsx`
- Triggers: Server request or client hydration
- Responsibilities: Create a request-scoped `QueryClient`, build the router, wire default error handling

**Edge Functions:**
- Location: `supabase/functions/*/index.ts`
- Triggers: External webhooks or authenticated dashboard calls
- Responsibilities: Authenticate, validate, persist, log, and call external APIs

## Architectural Constraints

- **Threading:** Browser event loop plus Cloudflare Worker request isolation; no shared process memory between SSR requests.
- **Global state:** Module-level `ownOrderIds` Set in `src/hooks/use-data.ts` (bounded to 200 entries) and Supabase client singletons in `src/integrations/supabase/client.ts`; SSR request caches are isolated by creating a `QueryClient` per request in `src/router.tsx`.
- **Circular imports:** No intentional cycles; routes import hooks/lib, hooks import lib/integrations, lib remains leaf-ward.
- **Generated files:** `src/routeTree.gen.ts` and `src/integrations/supabase/types.ts` are generated and must not be edited by hand.
- **Migrations:** `supabase/migrations/` is Lovable-managed; schema changes go through Lovable rather than hand-written migrations (`AGENTS.md`).
- **Server-only code:** The Next.js `server-only` package is banned; use `*.server.ts` or `@tanstack/react-start/server-only` (`eslint.config.js`).
- **Time zone:** Business dates are computed in Africa/Algiers via `src/lib/utils.ts` and `src/lib/dashboard-morning.ts`.
- **Secrets:** Only publishable Supabase values belong in browser code; service-role and carrier credentials stay server-side.

## Anti-Patterns

### Untyped Supabase Casts

**What happens:** Many calls use `(supabase as any).rpc(...)`, `as any` rows, or `(supabase as any).from(...)` (for example `src/routes/dashboard.tsx`, `src/hooks/use-data.ts`, `src/routes/health.tsx`).
**Why it's wrong:** It bypasses the generated `Database` types in `src/integrations/supabase/types.ts`, so schema or RPC argument drift becomes a runtime failure.
**Do this instead:** Type the client as `SupabaseClient<Database>` and call `supabase.rpc("get_dashboard_stats", { ... })` directly; regenerate types when the schema changes.

### Monolithic Route Files

**What happens:** Page files mix data fetching, derived calculations, dialogs, charts, and markup (`src/routes/dashboard.tsx` ~1,420 lines, `src/routes/orders.tsx` ~1,144, `src/routes/integrations.tsx` ~976).
**Why it's wrong:** Small changes require touching a large file and make behavior hard to test in isolation.
**Do this instead:** Extract query/mutation logic into `src/hooks/`, pure calculations into `src/lib/`, and sub-sections into `src/components/`, keeping routes as composition shells.

### Client-Side Full-Table Aggregation

**What happens:** `useCustomers` in `src/hooks/use-data.ts` pages through all orders, and analytics screens fetch broad order sets to aggregate in the browser.
**Why it's wrong:** Cost and latency grow with order volume and duplicate what Postgres can aggregate.
**Do this instead:** Add store-scoped RPCs (following `public.get_dashboard_stats`) and query them through `src/hooks/use-data.ts`.

### Direct Table Writes Where an RPC Exists

**What happens:** Stock can be changed through direct product updates in addition to the atomic `adjust_stock` RPC.
**Why it's wrong:** Bypassing the RPC skips product locking, payload updates, and the matching `stock_movements` row, causing races or duplicate history.
**Do this instead:** Always call `adjust_stock` for manual stock changes (`src/hooks/use-data.ts`, `AGENTS.md`).

## Error Handling

**Strategy:** Fail fast in data hooks, surface errors through React Query state and route boundaries, and report server errors with full cause chains.

**Patterns:**
- Hooks `throw error` on Supabase failures so React Query marks `isError`; routes render inline error states or empty states.
- Mutations call `toast.error(...)` (sonner) and leave cached data intact.
- `src/routes/__root.tsx` defines `errorComponent` and `notFoundComponent` for unexpected failures.
- `src/server.ts` wraps SSR errors, while `src/lib/error-capture.ts` preserves stacks that h3 would otherwise flatten.
- Edge functions return structured JSON errors and log to `intake_logs` / `carrier_logs` with redacted credentials.

## Cross-Cutting Concerns

**Logging:** `console.*` plus `src/lib/error-capture.ts`; persistent audits in `public.intake_logs`, `public.carrier_logs`, and `public.order_events`.
**Validation:** Zod schemas for external payloads and forms (`zod` ^4.6.7); database constraints and triggers provide the final guard.
**Authentication:** Supabase Auth session in `src/lib/auth-context.ts`, server auth middleware in `src/integrations/supabase/auth-middleware.ts`, and JWT/role checks inside edge functions.
**Authorization:** Store-scoped RLS with `owner` / `manager` / `agent` / `stock_keeper` roles, backed by `private.*` security-definer helpers in `supabase/migrations/`.
**Localization:** Trilingual bundles in `src/lib/i18n.ts` and RTL-aware layout in `src/routes/__root.tsx`.
**Money and dates:** Central formatters in `src/lib/coddz.ts` and `src/lib/utils.ts`; do not format currency or Algeria dates ad hoc.

---

*Architecture analysis: 2026-12-06*
