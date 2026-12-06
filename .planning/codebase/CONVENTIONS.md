# Coding Conventions

**Analysis Date:** 2026-12-06

## Naming Patterns

**Files:**
- Kebab-case for all TypeScript modules, components, and hooks: `dashboard-shell.tsx`, `use-data.ts`, `dashboard-morning.ts`, `carrier-errors.ts`
- Route files are URL-shaped: `orders.tsx` → `/orders`, `auth.callback.tsx` → `/auth/callback`, `__root.tsx` for the shell
- Server-only modules end in `.server.ts`: `src/integrations/supabase/client.server.ts`
- Tests mirror the subject and end in `.test.ts` / `.test.tsx`: `src/test/coddz.test.ts`, `src/test/use-data-hooks.test.tsx`
- Edge function folders use kebab-case and expose `index.ts`: `supabase/functions/carrier-send-order/index.ts`

**Functions:**
- `camelCase` verbs: `rowToOrder`, `computeDashboardKpis`, `normalizePhone`, `algeriaDateISO`
- Hooks are `useXxx`: `useDashboardOrders`, `useSaveOrder`, `useLanguage`
- Event handlers are `handleXxx` or inline arrows: `handleSubmit`, `onClick`
- Predicates read as questions: `isStoreMember`, `hasStoreRole`, `isKnownCarrier`

**Variables:**
- `camelCase`: `storeId`, `orderItems`, `queryClient`
- Module constants are `SCREAMING_SNAKE_CASE`: `BRAND_NAME`, `ORDER_STATUSES`, `PAGE_SIZE`, `SHIPPING_CARRIERS`
- Boolean flags use `is/has/can/should`: `isLoading`, `hasOrders`, `canManage`

**Types:**
- `PascalCase` for interfaces and type aliases: `Product`, `Order`, `OrderStatus`, `CarrierAdapter`, `AuthContextValue`
- Union string literals for finite sets: `type OrderStatus = "pending" | "confirmed" | ...` in `src/lib/coddz.ts`
- Database types mirror generated `Database` shapes in `src/integrations/supabase/types.ts`
- Use `import type` for type-only imports (for example `src/lib/domain.ts`)

## Code Style

**Formatting:**
- Prettier 3.7 (`prettier` + `eslint-plugin-prettier`)
- `printWidth: 100`, `semi: true`, `singleQuote: false` (double quotes), `trailingComma: "all"` (`.prettierrc`)
- Prettier runs through ESLint; `bun run format` writes formatting

**Linting:**
- ESLint 9 flat config in `eslint.config.js`
- Extends `@eslint/js` recommended and `typescript-eslint` recommended
- React Hooks recommended rules and `react-refresh/only-export-components` (warn, constant exports allowed)
- `@typescript-eslint/no-unused-vars` is disabled; rely on TypeScript (`noUnusedLocals` is also false)
- `no-restricted-imports` bans `server-only` with a TanStack-specific message
- Ignores `dist`, `.output`, `.vinxi`

**TypeScript:**
- `strict: true` with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noImplicitOverride`
- `allowImportingTsExtensions: true`, `moduleResolution: "Bundler"`, `noEmit: true`
- Path alias `@/*` → `./src/*` (`tsconfig.json`, `vitest.config.ts`)

## Import Organization

**Order (observed):**
1. Node built-ins (`node:fs`, `node:path`) in tests/tooling
2. Framework and third-party packages (`react`, `@tanstack/react-router`, `@tanstack/react-query`, `sonner`, `recharts`, `lucide-react`)
3. Local aliases (`@/integrations/...`, `@/hooks/...`, `@/lib/...`, `@/components/...`)
4. Relative imports within the same module family (`./coddz`, `./domain`)

There is no enforced import-order plugin; keep groups readable and match neighboring files.

**Path Aliases:**
- Always use `@/` for cross-directory imports: `@/lib/coddz`, `@/hooks/use-data`, `@/components/ui/button`
- Relative imports are used inside `src/lib/` for sibling modules and inside a folder for its own files
- Edge functions use relative imports such as `../_shared/helpers.ts` with explicit `.ts` extensions

## Error Handling

**Patterns:**
- Supabase calls check `error` and `throw error` so TanStack Query can surface `isError`: `src/hooks/use-data.ts`
- Non-fatal side effects (for example logging `order_events`) use `toast.warning(...)` and continue: `src/hooks/use-data.ts`
- User-actionable failures use `toast.error(e?.message ?? t.common.error)` (sonner) from routes/hooks; 62 `toast.*` call sites
- `catch` blocks type the error as `unknown` or `any`; prefer `unknown` plus narrowing in new code
- Route-level failures render via `errorComponent` / `notFoundComponent` in `src/routes/__root.tsx`
- SSR failures pass through `src/server.ts` and `src/lib/error-capture.ts`, which preserves the message, stack, and cause chain
- Edge functions return structured JSON errors and log to `intake_logs` / `carrier_logs`; never echo credentials

## Logging

**Framework:** `console` plus the error-capture wrapper.

**Patterns:**
- `console.error` for unexpected failures in the browser and edge code (`src/lib/shopify.tsx`, `src/routes/__root.tsx`)
- `src/lib/error-capture.ts` monkey-patches `console.error` to attach stack/cause context for the server log pipeline
- Persistent audit logs: `public.order_events`, `public.intake_logs`, `public.carrier_logs`
- Redact secrets before logging using `supabase/functions/_shared/carriers/redact.ts`

## Comments

**When to Comment:**
- Explain non-obvious intent and trade-offs, not restate code
- File-level header blocks document constraints (for example the Tailwind entry in `src/styles.css` and the SSR wrapper in `src/lib/error-capture.ts`)
- Inline comments accompany regexes, timezone math, SQL helpers, and security checks
- Avoid TODO/FIXME markers; none are present in `src/` or `supabase/`

**JSDoc/TSDoc:**
- Used sparingly for exported helpers with subtle behavior (for example `useAllOrders`, `useCustomers` in `src/hooks/use-data.ts`)
- Multi-line `/** ... */` blocks describe why a function exists and its cache/invalidation assumptions

## Function Design

**Size:**
- Prefer small, single-purpose helpers in `src/lib/` and `src/hooks/`
- Route components are allowed to be large composition functions, but extract logic as files grow (see CONCERNS.md)
- Pure calculators (`src/lib/kpi.ts`, `src/lib/dashboard-morning.ts`, `src/lib/daily-summary.ts`) stay framework-free and directly testable

**Parameters:**
- Object parameters for multi-field inputs: `saveOrder({ order, items })`, `adjustStock({ productId, change, reason })`
- Options objects for optional behavior; respect `exactOptionalPropertyTypes` by omitting rather than passing `undefined`
- Callbacks are typed inline or with local types; avoid `Function`

**Return Values:**
- Hooks return React Query results or small typed objects; exported pure functions declare explicit return types
- Mappers return domain models (`Order`, `Product`), not raw rows
- Mutations return `void` or the changed row; failures throw

## Module Design

**Exports:**
- Named exports only; no default exports in application code
- Hooks and helpers are exported from their file directly (`export function useX`)
- Route modules export a `Route` constant created by `createFileRoute`
- Edge functions export a handler (for testability) and a `Deno.serve` entry

**Barrel Files:**
- No barrel files (`index.ts`) in `src/`; import from the concrete file
- `index.ts` appears only as the required edge-function entrypoint

## React Conventions

- Function components with explicit props types; no class components
- Hooks called unconditionally at the top of components; derived values wrapped in `useMemo`
- Query keys are arrays with a stable prefix and `storeId`: `["orders", storeId]`, `["products", storeId]`, `["dashboard_stats", storeId]`
- Mutations invalidate the narrowest relevant keys in `onSuccess`, relying on the shared prefix for analytics screens
- Keep a single filtered `onAuthStateChange` listener in `src/routes/__root.tsx`; do not add another
- Sign-out uses the 4-step teardown (`cancelQueries`, `clear`, `signOut`, `navigate(..., { replace: true })`)
- Authenticated pages wrap content in `RequireAuth` and usually `DashboardShell`
- Use `src/components/ui/*` primitives instead of raw HTML controls where one exists

## Styling Conventions

- Tailwind v4 utilities with design tokens defined in `src/styles.css` (`--color-*`, `--font-*`, oklch values)
- No `tailwind.config.js` and no PostCSS plugin; configuration lives in `src/styles.css`
- Use `cn()` from `src/lib/utils.ts` for conditional classes
- Prefer semantic tokens (`bg-surface`, `text-on-surface-variant`, `border-outline-variant`) over raw colors
- RTL is driven by `dir` on the document root; use logical spacing/alignment where possible
- Icons: `lucide-react` for UI icons; Google Material Symbols via the `.material-symbols-outlined` class where the design calls for it

## Localization Conventions

- Never hardcode user-facing copy; add keys to the `ar`, `fr`, and `en` bundles in `src/lib/i18n.ts`
- Read copy through `useLanguage().t` in components and `getStoredT()` in non-React code
- Keep the three language bundles structurally identical; tests such as `src/test/localized-route-copy.test.tsx` enforce coverage
- Format currency with `formatDA` and Algeria dates with helpers in `src/lib/utils.ts`; do not use raw `toLocaleString`
- Phone numbers are normalized through `normalizePhone` in `src/lib/coddz.ts` before storage/comparison

## Data & Database Conventions

- Every business table carries `store_id`; every read/write filters or inserts it even though RLS enforces it
- Authorization belongs in RLS (`private.is_store_member`, `private.has_store_role`), not in client conditionals
- Use RPCs for atomic operations: `adjust_stock`, `create_api_key`, `get_dashboard_stats`, `get_dashboard_daily_series`, `set_integration_secret`, `set_carrier_credentials`
- Do not insert a second `stock_movements` row after `adjust_stock`; the RPC writes it atomically
- Schema changes go through Lovable; never hand-edit `supabase/migrations/` (`AGENTS.md`)
- Access Supabase through `src/hooks/use-data.ts` or a focused hook, not directly inside presentational components
- Keep `src/lib/domain.ts` mappers as the boundary between DB rows and UI models

## Validation Conventions

- External payload validation lives in edge functions (`supabase/functions/_shared/helpers.ts` and `ingest-*` handlers)
- Forms use controlled React state plus explicit checks; the shadcn `Form` wrapper in `src/components/ui/form.tsx` is available but not the dominant pattern
- Zod ^4.6.7 and react-hook-form ^7.71.2 are installed; new validation-heavy forms may adopt them, but match the surrounding form's approach first
- Database constraints/triggers are the last line of defense for invariants such as order numbers and stock

---

*Convention analysis: 2026-12-06*
