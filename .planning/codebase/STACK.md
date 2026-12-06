# Technology Stack

**Analysis Date:** 2026-12-06

## Languages

**Primary:**
- TypeScript 5.8.3 - Application code across `src/**/*.ts`, `src/**/*.tsx`, and Supabase edge functions in `supabase/functions/**`
- TSX / React 19.2 - Route components (`src/routes/`) and UI components (`src/components/`)

**Secondary:**
- SQL / PL/pgSQL - Database schema, RLS policies, triggers, and RPCs in `supabase/migrations/*.sql`
- CSS - Tailwind v4 design tokens and theme in `src/styles.css`
- HTML - Confirmation email template in `supabase/templates/confirm-signup.html`
- Deno TypeScript - Supabase Edge Functions use Deno-style imports and `Deno.env.get`

## Runtime

**Environment:**
- Browser (client) plus an SSR server bundle built for Cloudflare Workers via Nitro
- Node.js 22 types (`@types/node` ^22.16.5) for tooling and tests

**Package Manager:**
- Bun (CI uses `oven-sh/setup-bun@v2`; scripts run with `bun run`)
- Lockfile: present (`bun.lock`)
- Supply-chain guard: `bunfig.toml` sets `minimumReleaseAge = 86400` (24h) with Lovable packages allow-listed

## Frameworks

**Core:**
- `@tanstack/react-start` 1.168.61 - Full-stack React framework, SSR entry and server functions
- `@tanstack/react-router` 1.170.42 - File-based routing from `src/routes/`
- `@tanstack/router-plugin` 1.168.43 - Generates `src/routeTree.gen.ts`
- `@tanstack/react-query` ^5.101.1 - Server-state caching, pagination, and invalidation
- React ^19.2.0 / React DOM ^19.2.0 - UI runtime
- Vite 8.1.7 - Dev server and production build
- Tailwind CSS ^4.3.5 - Styling via the Vite plugin, configured entirely in `src/styles.css`
- shadcn/ui "new-york" style + Radix primitives - Component library under `src/components/ui/` (`components.json`)

**Testing:**
- Vitest ^4.1.12 - Unit and integration test runner (`vitest.config.ts`)
- `@testing-library/react` ^16.0.0 + `@testing-library/jest-dom` ^6.6.0 - Component/hook testing
- jsdom ^20.0.3 - DOM environment
- `@electric-sql/pglite` ^0.6.1 - In-process Postgres used to execute real migration SQL in tests

**Build/Dev:**
- `@lovable.dev/vite-tanstack-config` 2.28.0 - Wraps TanStack Start, React, Tailwind, tsconfig paths, Nitro, env injection, and error logging (`vite.config.ts`)
- Nitro `3.0.260603-beta` - Server build/runtime target (Cloudflare by default)
- ESLint ^9.32.0 (flat config) + typescript-eslint ^8.73.0 - Linting (`eslint.config.js`)
- Prettier ^3.7.3 - Formatting (`.prettierrc`)
- TypeScript ^5.8.3 - Strict type checking (`tsconfig.json`)

## Key Dependencies

**Critical:**
- `@supabase/supabase-js` ^2.119.2 - Auth, Postgres queries, RPCs, Storage, Realtime (`src/integrations/supabase/client.ts`)
- `zod` ^4.6.7 - Runtime validation of external payloads and forms
- `zustand` ^5.1.0 - Client cart state (`src/stores/cart-store.ts`)
- `react-hook-form` ^7.71.2 + `@hookform/resolvers` ^5.2.2 - Form state and Zod validation
- `recharts` ^2.15.4 - Dashboard/analytics charts (`src/routes/dashboard.tsx`, `src/routes/analytics.tsx`)
- `date-fns` ^4.1.0 - Date arithmetic; Algeria-local helpers live in `src/lib/utils.ts`
- `sonner` ^2.0.7 - Toast notifications
- `lucide-react` ^0.575.0 - Icons (Google Material Symbols also used via CSS in `src/styles.css`)

**Infrastructure:**
- `@radix-ui/*` (28 packages) and `cmdk`, `vaul`, `embla-carousel-react`, `react-day-picker`, `react-resizable-panels`, `input-otp` - shadcn/ui interaction primitives
- `class-variance-authority` ^0.7.1, `clsx` ^2.1.1, `tailwind-merge` ^3.5.0 - Class composition (`src/lib/utils.ts`)
- `vite-tsconfig-paths` ^6.0.2 - `@/*` path alias resolution
- `tw-animate-css` ^1.3.4 - Tailwind animation utilities

## Configuration

**Environment:**
- Browser build reads `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_PROJECT_ID`; resolution and fallbacks are in `src/lib/supabase-env.ts` and `src/integrations/supabase/client.ts`
- Edge functions read `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` via `Deno.env.get`
- `.env` and `.env.example` exist in the repo root. `.env` is intentionally committed for Lovable build-time `VITE_*` values (`.gitignore`); contents are not reproduced here
- CI injects placeholder Supabase values for the build step (`.github/workflows/ci.yml`)

**Build:**
- `vite.config.ts` delegates to `@lovable.dev/vite-tanstack-config` and points TanStack Start's server entry at `src/server.ts`
- `vitest.config.ts` - jsdom, globals, `src/test/setup.ts`, `@` alias
- `tsconfig.json` - strict mode with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, and `noImplicitReturns`
- `eslint.config.js` - flat config, React Hooks rules, Prettier integration, bans the Next.js `server-only` import
- `.prettierrc` - `printWidth: 100`, double quotes, semicolons, trailing commas

## Platform Requirements

**Development:**
- Bun (preferred) or Node.js plus npm
- A Supabase project (hosted project id in `supabase/config.toml`) for auth/data features
- Supabase CLI for edge function tooling and email templates
- Commands: `bun run dev`, `bun run build`, `bun run lint`, `bun run test`, `bun run test:watch`, `bun run format`

**Production:**
- Lovable Cloud hosting at `https://coddz-arabic-merchant-hub.lovable.app`
- Supabase project `lxfgczdincyjtmfpyecm` for Postgres, Auth, Storage, Realtime, and Edge Functions
- GitHub `main` is the sync point with Lovable; see `AGENTS.md`

---

*Stack analysis: 2026-12-06*
