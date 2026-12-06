# Codebase Structure

**Analysis Date:** 2026-12-06

## Directory Layout

```text
coddz-arabic-merchant-hub/
├── src/                      # Application source
│   ├── assets/               # Local asset manifests (JSON) for generated images
│   ├── components/           # Shared and feature components
│   │   ├── illustrations/    # Decorative SVG/JSX illustration components
│   │   ├── landing/          # Landing-page sections
│   │   └── ui/               # shadcn/ui primitives (46 files)
│   ├── config/               # Static product configuration (`plans.ts`)
│   ├── hooks/                # React hooks for data, language, cart sync, templates
│   ├── integrations/         # Supabase clients, auth middleware, generated DB types
│   │   └── supabase/         # `client.ts`, `client.server.ts`, `types.ts`, auth helpers
│   ├── lib/                  # Pure domain logic, constants, i18n, formatters
│   ├── routes/               # TanStack file-based routes (URL surface)
│   ├── stores/               # Zustand stores (`cart-store.ts`)
│   ├── test/                 # Vitest suites and shared test setup
│   ├── router.tsx            # Router factory (per-request QueryClient)
│   ├── server.ts             # SSR request/error wrapper
│   ├── start.ts              # TanStack Start entry
│   ├── routeTree.gen.ts      # Generated route tree (do not edit)
│   └── styles.css            # Tailwind v4 entry + design tokens
├── supabase/
│   ├── functions/            # Deno edge functions and shared carrier code
│   │   ├── _shared/          # Helpers, carrier adapters, redaction, registry
│   │   ├── carrier-cancel/
│   │   ├── carrier-connect/
│   │   ├── carrier-locations/
│   │   ├── carrier-send-order/
│   │   ├── carrier-sync/
│   │   ├── carrier-webhook/
│   │   ├── ingest-order/
│   │   ├── ingest-shopify/
│   │   └── ingest-woocommerce/
│   ├── migrations/           # Lovable-managed SQL schema/RLS/triggers (11 files)
│   ├── templates/            # Auth email HTML (`confirm-signup.html`)
│   └── config.toml           # Project id and per-function JWT settings
├── public/                   # Static files served by the app
│   ├── images/carriers/      # Carrier logos
│   ├── images/stitch/        # Brand/design images
│   ├── robots.txt
│   └── favicon.ico
├── design/                   # Design references and static HTML screens
│   ├── screens/              # Desktop/mobile HTML mockups
│   ├── images/               # Mockup imagery
│   ├── design_system.md
│   ├── README.md
│   └── tailwind.stitch.config.js
├── docs/                     # Operational documentation
│   ├── carriers/zrexpress.md # ZR Express API reference used by the adapter
│   └── email-confirmation.md
├── .github/workflows/ci.yml  # GitHub Actions quality gate
├── .lovable/                 # Lovable project metadata and north-star metric
├── .planning/                # GSD planning artifacts (this map lives here)
├── package.json
├── bun.lock
├── bunfig.toml               # Bun install policy (24h release-age guard)
├── vite.config.ts
├── vitest.config.ts
├── eslint.config.js
├── tsconfig.json
├── .prettierrc
├── components.json           # shadcn/ui configuration
├── AGENTS.md                 # Lovable operating rules + app rules
├── README.md
└── roadmap.md
```

## Directory Purposes

**`src/routes/`:**
- Purpose: Defines every URL through TanStack Start file-based routing
- Contains: Page components, route head metadata, route-level loaders/guards
- Key files: `__root.tsx` (app shell), `index.tsx` (landing), `dashboard.tsx`, `orders.tsx`, `products.tsx`, `integrations.tsx`, `settings.tsx`, `team.tsx`, `checkout.tsx`, `auth.tsx`, `auth.callback.tsx`, `README.md` (routing rules)

**`src/components/`:**
- Purpose: Reusable UI and feature composition
- Contains: Shell/layout, dialogs, charts, wizards, illustrations, shadcn primitives
- Key files: `dashboard-shell.tsx`, `require-auth.tsx`, `realtime-provider.tsx`, `send-order-dialog.tsx`, `daily-summary.tsx`, `signup-wizard.tsx`, `onboarding-wizard.tsx`

**`src/components/ui/`:**
- Purpose: shadcn/ui component primitives generated/adapted from the "new-york" style
- Contains: 46 files such as `button.tsx`, `dialog.tsx`, `table.tsx`, `sidebar.tsx`, `form.tsx`
- Key files: `components.json` defines aliases and style

**`src/hooks/`:**
- Purpose: Encapsulate data access and reusable client behavior
- Contains: Query/mutation hooks, language provider, cart sync, WhatsApp templates, mobile breakpoint
- Key files: `use-data.ts` (central Supabase data layer), `use-language.tsx`, `use-cart-sync.ts`, `use-whatsapp-templates.ts`, `use-mobile.tsx`

**`src/lib/`:**
- Purpose: Browser-safe domain logic with no React dependency (except `shopify.tsx`)
- Contains: Constants, mappers, calculators, formatters, i18n, preference/draft storage, error helpers
- Key files: `coddz.ts`, `domain.ts`, `i18n.ts`, `utils.ts`, `kpi.ts`, `dashboard-morning.ts`, `daily-summary.ts`, `team.ts`, `csv.ts`, `preferences.ts`, `signup-draft.ts`, `whatsapp-templates.ts`, `carrier-errors.ts`, `shopify.tsx`, `auth-context.ts`

**`src/integrations/supabase/`:**
- Purpose: Isolate Supabase wiring and generated types
- Contains: Browser client, server client, auth middleware, preview storage adapter, `Database` types
- Key files: `client.ts`, `client.server.ts`, `auth-middleware.ts`, `types.ts`, `previewAuthStorage.ts`

**`src/stores/`:**
- Purpose: Global client state
- Contains: Zustand cart store used by checkout and cart sync
- Key files: `cart-store.ts`

**`src/config/`:**
- Purpose: Static product configuration
- Contains: Plan catalog (`starter`, `pro`, `business`) marked as placeholder values
- Key files: `plans.ts`

**`src/test/`:**
- Purpose: All automated tests plus shared setup
- Contains: 42 `*.test.ts(x)` files and `setup.ts` (jest-dom, `matchMedia`, `ResizeObserver`, `scrollTo` mocks)
- Key files: `setup.ts`, `order-stock-sql.test.ts`, `use-data-hooks.test.tsx`, `webhook-auth.test.ts`, `app-routing.test.tsx`

**`supabase/functions/`:**
- Purpose: Server-side trusted operations
- Contains: Intake webhooks, carrier lifecycle functions, shared helpers/adapters
- Key files: `_shared/helpers.ts`, `_shared/carriers/{types,registry,zrexpress,server,redact,http,messages}.ts`, `ingest-*/index.ts`, `carrier-*/index.ts`

**`supabase/migrations/`:**
- Purpose: Postgres schema, RLS, triggers, and RPCs
- Contains: 11 timestamped SQL files applied in order
- Key files: `20261124121521_c74c578a-...sql` (roles/RLS/triggers/RPC core), `20261124121643_...sql` (policy refinements)

**`supabase/templates/`:**
- Purpose: Provider-native auth email HTML
- Contains: `confirm-signup.html` (Arabic RTL, inline styles)

**`design/`:**
- Purpose: Visual source of truth and static mockups
- Contains: HTML screens for landing/dashboard/orders/checkout, design-system notes, images
- Key files: `design_system.md`, `screens/*.html`

**`docs/`:**
- Purpose: Integration and operations documentation
- Contains: ZR Express API reference, email confirmation activation steps
- Key files: `carriers/zrexpress.md`, `email-confirmation.md`

## Key File Locations

**Entry Points:**
- `src/router.tsx`: Creates the router and a request-scoped `QueryClient`
- `src/server.ts`: SSR request entry and error wrapper
- `src/start.ts`: TanStack Start bootstrap
- `src/routes/__root.tsx`: HTML shell, providers, auth listener, global error/not-found UI

**Configuration:**
- `package.json`: Scripts and dependency versions
- `vite.config.ts`: Lovable TanStack config and server entry
- `vitest.config.ts`: jsdom test configuration
- `eslint.config.js`: Flat ESLint config and restricted imports
- `tsconfig.json`: Strict TypeScript settings and `@/*` alias
- `.prettierrc`: Formatting rules
- `components.json`: shadcn/ui aliases and style
- `supabase/config.toml`: Supabase project id and function JWT settings
- `bunfig.toml`: Bun install policy
- `.github/workflows/ci.yml`: CI gates

**Core Logic:**
- `src/hooks/use-data.ts`: All primary reads/mutations and query keys
- `src/lib/domain.ts`: `Product`/`Order` models and row mappers
- `src/lib/coddz.ts`: Brand, statuses, carriers, wilayas, formatters, phone normalization
- `src/lib/i18n.ts`: Arabic/French/English translation bundles
- `src/lib/dashboard-morning.ts`: Dashboard date ranges, attention items, daily series
- `src/lib/kpi.ts`: KPI computation from dashboard stats
- `src/lib/daily-summary.ts`: Daily summary numbers
- `src/integrations/supabase/types.ts`: Generated `Database` table/RPC surface

**Testing:**
- `src/test/setup.ts`: Global test environment shims
- `src/test/*.test.ts(x)`: Unit, component, hook, webhook, and SQL tests
- `src/test/order-stock-sql.test.ts`: Executes real migration SQL in PGlite

## Naming Conventions

**Files:**
- Kebab-case for modules and components: `dashboard-shell.tsx`, `use-data.ts`, `dashboard-morning.ts`, `zrexpress.ts`
- Route files map directly to URLs: `orders.tsx` → `/orders`, `auth.callback.tsx` → `/auth/callback`
- Tests mirror the subject with `.test`: `coddz.test.ts`, `use-data-hooks.test.tsx`
- Server-only modules use `.server.ts`: `client.server.ts`

**Directories:**
- Lowercase plural for collections: `routes/`, `components/`, `hooks/`, `migrations/`, `functions/`
- Special grouping by role: `_shared/` for edge helpers, `ui/` for primitives, `test/` for tests

**Symbols:**
- Components and types: `PascalCase` (`DashboardShell`, `OrderStatus`, `CarrierAdapter`)
- Hooks: `useXxx` (`useDashboardOrders`, `useLanguage`)
- Functions/variables: `camelCase` (`rowToOrder`, `normalizePhone`, `storeId`)
- Constants: `SCREAMING_SNAKE_CASE` (`BRAND_NAME`, `ORDER_STATUSES`, `PAGE_SIZE`)
- Database columns/RPCs: `snake_case` (`store_id`, `get_dashboard_stats`)

## Where to Add New Code

**New Feature (dashboard page or flow):**
- Primary code: add a route in `src/routes/<feature>.tsx`, compose from `src/components/`
- Data access: add query/mutation hooks in `src/hooks/use-data.ts` (or a focused sibling hook)
- Shared calculations: put pure logic in `src/lib/<feature>.ts`
- Tests: add `src/test/<feature>.test.ts(x)`

**New Component/Module:**
- Feature component: `src/components/<feature>.tsx`
- shadcn primitive: `src/components/ui/<primitive>.tsx` (follow `components.json` aliases)
- Illustration: `src/components/illustrations/` or `src/components/<name>-illustration.tsx`

**New Route:**
- Add `src/routes/<name>.tsx` with `createFileRoute("/<name>")`; do not edit `src/routeTree.gen.ts`
- Protect authenticated pages by wrapping content in `RequireAuth` and `DashboardShell` as existing pages do

**New Edge Function:**
- Create `supabase/functions/<name>/index.ts`
- Put shared logic in `supabase/functions/_shared/`
- Register JWT behavior in `supabase/config.toml`
- Add tests under `src/test/` (import the handler directly, as `webhook-auth.test.ts` does)

**New Carrier Integration:**
- Add API notes under `docs/carriers/<carrier>.md`
- Implement `CarrierAdapter` in `supabase/functions/_shared/carriers/<carrier>.ts`
- Register it in `supabase/functions/_shared/carriers/registry.ts` and extend `KNOWN_CARRIERS`
- Add the display entry in `CARRIER_OPTIONS` in `src/lib/coddz.ts`

**Utilities:**
- Shared helpers: `src/lib/utils.ts` (generic) or a new `src/lib/<topic>.ts`
- Class-name composition: use `cn` from `src/lib/utils.ts`

**Database Changes:**
- Do not hand-edit `supabase/migrations/`; request schema changes through Lovable per `AGENTS.md`
- After any schema change, regenerate `src/integrations/supabase/types.ts`

## Special Directories

**`src/routeTree.gen.ts`:**
- Purpose: Generated route manifest consumed by the router
- Generated: Yes
- Committed: Yes (do not edit)

**`src/integrations/supabase/types.ts`:**
- Purpose: Generated Supabase `Database` types
- Generated: Yes
- Committed: Yes (do not edit)

**`.planning/`:**
- Purpose: GSD planning artifacts, including this codebase map in `.planning/codebase/`
- Generated: Partly (by GSD commands)
- Committed: Yes

**`.lovable/`:**
- Purpose: Lovable project metadata and north-star metric
- Generated: Yes (Lovable)
- Committed: Yes (do not delete without asking)

**`supabase/migrations/`:**
- Purpose: Applied database history
- Generated: No (hand-authored through Lovable)
- Committed: Yes (managed by Lovable)

**`src/components/ui/`:**
- Purpose: Vendored shadcn/ui primitives
- Generated: Initially scaffolded, then project-owned
- Committed: Yes

**`.github/`:**
- Purpose: CI workflow
- Generated: No
- Committed: Yes

---

*Structure analysis: 2026-12-06*
