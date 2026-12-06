# Testing Patterns

**Analysis Date:** 2026-12-06

## Test Framework

**Runner:**
- Vitest ^4.1.12
- Config: `vitest.config.ts`
- Environment: `jsdom`
- Globals enabled (`describe`, `it`, `expect`, `vi` available without imports, though most files import them explicitly)
- Setup file: `src/test/setup.ts`
- Include pattern: `src/**/*.{test,spec}.{ts,tsx}`

**Assertion Library:**
- Vitest `expect`
- `@testing-library/jest-dom/vitest` matchers loaded in `src/test/setup.ts` (for example `toBeInTheDocument`)
- `@testing-library/react` queries and `renderHook` / `waitFor` / `act`

**Run Commands:**
```bash
bun run test            # Run all tests once (vitest run)
bun run test:watch      # Watch mode (vitest)
bunx vitest run src/test/use-data-hooks.test.tsx   # Run one file
bun run lint            # ESLint, run before tests in CI
bun run build           # Production build, run after tests in CI
```

There is no coverage script or coverage threshold configured.

## Test File Organization

**Location:**
- Separate test tree: all suites live in `src/test/`, not co-located with source
- Edge-function tests import handlers directly from `supabase/functions/**` via relative paths

**Naming:**
- `<subject>.test.ts` for pure logic, server helpers, hooks, and SQL
- `<subject>.test.tsx` for component and route tests
- `setup.ts` is the only non-test file in `src/test/`

**Structure:**
```text
src/test/
├── setup.ts                       # jest-dom + browser API shims
├── coddz.test.ts                  # brand/status/wilaya/phone formatters
├── domain.test.ts                 # row/model mappers
├── order-stock-sql.test.ts        # real migration SQL in PGlite
├── stock-adjustment-sql.test.ts   # adjust_stock RPC behavior
├── use-data-hooks.test.tsx        # data hooks with fake Supabase
├── webhook-auth.test.ts           # Shopify/WooCommerce HMAC auth
├── webhook-intake.test.ts         # intake parsing/persistence
├── carrier-server.test.ts         # carrier request helpers/rate limits
├── carrier-zrexpress.test.ts      # ZR Express adapter mapping
├── app-routing.test.tsx           # route tree matching
├── auth-page.test.tsx             # sign-in UI
├── dashboard-morning.test.tsx     # dashboard cards/calculators
├── localized-route-copy.test.tsx  # ar/fr/en copy coverage
└── ...                            # 42 suites total
```

## Test Structure

**Suite Organization:**
```typescript
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { AuthContext } from "@/lib/auth-context";
import type { AuthContextValue } from "@/lib/auth-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const fakeTables: Record<string, any[]> = {};
const shipmentInserts: any[] = [];

vi.mock("@/integrations/supabase/client", () => {
  const supabase: any = {
    from: (table: string) => {
      const rows: any[] = fakeTables[table] ?? [];
      const chain: any = {
        select: () => chain,
        eq: () => chain,
        order: () => chain,
        range: (from: number, to: number) =>
          Promise.resolve({ data: rows.slice(from, to + 1), error: null }),
        insert: (row: any) => {
          if (table === "shipments") shipmentInserts.push(row);
          return Promise.resolve({ data: row, error: null });
        },
      };
      return chain;
    },
  };
  return { supabase };
});

describe("use-data hooks", () => {
  beforeEach(() => {
    for (const key of Object.keys(fakeTables)) delete fakeTables[key];
    shipmentInserts.length = 0;
  });

  it("creates a shipment with the active store id", async () => {
    // arrange fakeTables, renderHook with providers, assert, waitFor
  });
});
```

**Patterns:**
- Setup: `beforeEach` resets in-memory tables and captured inserts; SQL suites delete rows and set the JWT subject
- Teardown: SQL suites close PGlite in `afterAll`; Testing Library auto-cleans between tests
- Assertion: query the rendered UI with `screen.getBy*` or inspect hook `result.current`; assert on captured insert/filter arrays for side effects
- Arrange/act/assert is applied consistently; helpers such as `withLanguage(ui)` and `makeOrder(now)` keep suites readable

## Mocking

**Framework:** Vitest `vi.mock`, `vi.fn`, `vi.spyOn`.

**Patterns:**
```typescript
// Mock the Supabase module with an in-memory query builder
vi.mock("@/integrations/supabase/client", () => {
  const chain: any = {
    select: () => chain,
    eq: () => chain,
    maybeSingle: () => Promise.resolve({ data: null, error: null }),
    insert: (row: any) => Promise.resolve({ data: row, error: null }),
  };
  return { supabase: { from: () => chain, rpc: vi.fn() } };
});

// Mock TanStack Router navigation while keeping the real components
vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
    "@tanstack/react-router",
  );
  return {
    ...actual,
    useNavigate: () => navigateMock,
    Link: ({ children, to, ...rest }: any) => <a href={to} {...rest}>{children}</a>,
  };
});
```

**What to Mock:**
- The Supabase client (`@/integrations/supabase/client`) for hook and page tests
- Router navigation (`useNavigate`, `Link`) when a component only needs navigation side effects
- Auth context values by rendering inside `AuthContext.Provider` with a typed `AuthContextValue`
- Browser APIs in `src/test/setup.ts` (`matchMedia`, `ResizeObserver`, `scrollTo`)

**What NOT to Mock:**
- Pure `src/lib/` calculators, formatters, and mappers; test them directly
- The translation bundles; render with the real `LanguageProvider`
- Real SQL behavior; use PGlite and the actual migration file instead of mocking Postgres
- Edge-function security logic; call the real HMAC/validation helpers

## Fixtures and Factories

**Test Data:**
```typescript
function makeOrder(now: Date): Order {
  return {
    id: "order-1",
    store_id: "store-1",
    number: "1042",
    name: "سارة",
    phone: "0550000000",
    wilaya: "16",
    commune: "Alger",
    product: "سماعات لاسلكية",
    amount: 12500,
    status: "new",
    carrier: "zrexpress",
    date: "2026-11-30",
    created_at: new Date(now.getTime() - 45 * 60_000).toISOString(),
    source: "woocommerce",
    flags: { duplicate: true, previous_returns: 2 },
  };
}
```

**Location:**
- Factories are defined inline at the top of the suite that needs them (e.g. `src/test/dashboard-morning.test.tsx`)
- Fake Supabase tables are module-level objects reset in `beforeEach` (e.g. `src/test/use-data-hooks.test.tsx`)
- No shared fixture directory

## Coverage

**Requirements:** None enforced; no coverage provider configured.

**View Coverage:**
```bash
# No coverage script exists. To inspect locally:
bunx vitest run --coverage
```

No coverage thresholds are configured in `vitest.config.ts` or CI.

## Test Types

**Unit Tests:**
- Pure logic in `src/lib/`: `src/test/coddz.test.ts`, `src/test/domain.test.ts`, `src/test/kpi`-related suites, `src/test/dashboard-morning.test.tsx`, `src/test/team.test.ts`, `src/test/csv-security.test.ts`
- Date/timezone helpers: `src/test/algeria-dates.test.ts`

**Component / Integration Tests:**
- Render routes and components with real providers and mocked Supabase/router: `src/test/auth-page.test.tsx`, `src/test/signup-page.test.tsx`, `src/test/dashboard-morning.test.tsx`, `src/test/integrations.test.tsx`, `src/test/settings-whatsapp-templates.test.tsx`
- Routing: `src/test/app-routing.test.tsx` uses `createRouter` + `matchRoutes` without running loaders or rendering
- Hook integration: `src/test/use-data-hooks.test.tsx`, `src/test/stock-adjustment-hook.test.tsx`, `src/test/realtime-invalidation.test.tsx`

**Server / Edge Function Tests:**
- Handlers imported directly: `src/test/webhook-auth.test.ts`, `src/test/webhook-intake.test.ts`, `src/test/carrier-server.test.ts`, `src/test/carrier-zrexpress.test.ts`
- Fakes model the real schema (`integration_secrets`, `intake_logs`) rather than arbitrary shapes

**Database Tests:**
- `src/test/order-stock-sql.test.ts` and `src/test/stock-adjustment-sql.test.ts` run the real migration SQL inside PGlite
- Each suite recreates roles, `auth.uid()`, tables, and triggers, then asserts stock/movement invariants

**E2E Tests:**
- Not used. There is no Playwright/Cypress configuration.

## Common Patterns

**Async Testing:**
```typescript
const { result } = renderHook(() => useSaveOrder(), { wrapper });

await act(async () => {
  await result.current.mutateAsync({ id: "order-1", status: "confirmed" });
});

await waitFor(() => expect(result.current.isSuccess).toBe(true));
expect(shipmentInserts).toHaveLength(1);
```

**Error Testing:**
```typescript
await expect(readJsonObject(arrayRequest)).rejects.toThrow(CARRIER_MESSAGES.invalidInput);

const leaked = carrierErrorResponse(new Error("secret-api-key/headers"), CORS);
expect(leaked.status).toBe(500);
await expect(leaked.text()).resolves.not.toContain("secret-api-key");
```

**SQL Invariant Testing:**
```typescript
beforeAll(async () => {
  await db.exec("CREATE ROLE anon; CREATE ROLE authenticated; CREATE SCHEMA auth; ...");
  await db.exec(readFileSync("supabase/migrations/<file>.sql", "utf8"));
}, 30_000);
```

**Provider Wrapper:**
```typescript
function withLanguage(ui: React.ReactNode) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}
```

## CI Integration

`.github/workflows/ci.yml` runs `bun install --frozen-lockfile`, `bun run lint`, `bun run test`, then `bun run build` with placeholder Supabase environment values. Tests must pass without a live Supabase project or network access.

---

*Testing analysis: 2026-12-06*
