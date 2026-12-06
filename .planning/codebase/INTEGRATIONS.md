# External Integrations

**Analysis Date:** 2026-12-06

## APIs & External Services

**Backend-as-a-Service:**
- Supabase - Postgres, Auth, Storage, Realtime, and Edge Functions
  - SDK/Client: `@supabase/supabase-js` ^2.119.2, wrapped in `src/integrations/supabase/client.ts`
  - Server client: `src/integrations/supabase/client.server.ts`
  - Auth: `VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY` (browser), `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (edge functions)
  - Project id: `lxfgczdincyjtmfpyecm` (`supabase/config.toml`)

**Shopify Storefront API:**
- Reads products/variants and probes carts for the public checkout flow
  - SDK/Client: raw `fetch` in `src/lib/shopify.tsx`
  - Endpoint: `https://codyou-eux1k-tb5n10pi.myshopify.com/api/2026-10/graphql.json`
  - Auth: hardcoded Storefront access token constant in `src/lib/shopify.tsx` (see CONCERNS.md)
  - Used by: `src/stores/cart-store.ts` (`probeCart`) and `src/lib/shopify.tsx`

**Shopify Admin Webhooks (inbound):**
- Receives order events and creates store orders
  - Endpoint: `supabase/functions/ingest-shopify/index.ts`
  - Auth: HMAC-SHA256 signature from the integration secret; `verify_jwt = false` in `supabase/config.toml`
  - Handler: `supabase/functions/ingest-shopify/handler.ts`

**WooCommerce Webhooks (inbound):**
- Receives order events and creates store orders
  - Endpoint: `supabase/functions/ingest-woocommerce/index.ts`
  - Auth: HMAC-SHA256 signature from the integration secret; `verify_jwt = false` in `supabase/config.toml`

**Generic Order Intake API:**
- Accepts orders from arbitrary external storefronts
  - Endpoint: `supabase/functions/ingest-order/index.ts`
  - Auth: store API key created through the `create_api_key` RPC; `verify_jwt = false` in `supabase/config.toml`
  - Shared parsing/validation: `supabase/functions/_shared/helpers.ts`

**Carrier APIs (ZR Express):**
- Creates parcels, syncs tracking, cancels orders, and looks up territories/hubs
  - Adapter: `supabase/functions/_shared/carriers/zrexpress.ts`
  - Registry: `supabase/functions/_shared/carriers/registry.ts` (only `zrexpress` registered today)
  - Reference notes: `docs/carriers/zrexpress.md`
  - Functions: `supabase/functions/carrier-connect/`, `carrier-locations/`, `carrier-send-order/`, `carrier-sync/`, `carrier-cancel/`
  - Auth: `verify_jwt = true`; store credentials are read server-side from `public.carrier_credentials`

**Carrier Webhooks (inbound):**
- Receives parcel status updates from ZR Express
  - Endpoint: `supabase/functions/carrier-webhook/index.ts`
  - Auth: Svix HMAC signature with timestamp tolerance and `svix-id`; `verify_jwt = false` in `supabase/config.toml`
  - Shared security helpers: `supabase/functions/_shared/carriers/server.ts`

**WhatsApp Click-to-Chat:**
- Order confirmation and customer messaging via `https://wa.me/<phone>?text=...` deep links
  - Templates: `src/lib/whatsapp-templates.ts`
  - Hook: `src/hooks/use-whatsapp-templates.ts`
  - No WhatsApp Business API is called; templates and links are generated client-side

**Transactional Email:**
- Supabase Auth confirmation emails delivered through Resend SMTP
  - Template: `supabase/templates/confirm-signup.html`
  - Activation steps (hosted dashboard): `docs/email-confirmation.md`
  - Configuration lives in Supabase, not in this repo

## Data Storage

**Databases:**
- Supabase Postgres (hosted project `lxfgczdincyjtmfpyecm`)
  - Connection: `VITE_SUPABASE_URL` / `SUPABASE_URL`
  - Client: `@supabase/supabase-js`; generated row types in `src/integrations/supabase/types.ts`
  - Schema: 11 migrations in `supabase/migrations/*.sql`
  - Multi-tenancy: every business table carries `store_id` and is protected by store-scoped RLS using `private.is_store_member` and `private.has_store_role`

**File Storage:**
- Supabase Storage bucket `logos` - store logos and product images
  - Browser access: `supabase.storage.from("logos")` in `src/components/onboarding-wizard.tsx`, `src/components/signup-wizard.tsx`, `src/routes/products.tsx`, `src/routes/health.tsx`
  - The bucket is not created by any migration in `supabase/migrations/`; it must exist in the hosted project

**Caching:**
- TanStack Query in-memory cache (per request on the server, per tab in the browser)
- Browser `localStorage` for language, remembered auth email, signup drafts, preferences, WhatsApp templates, and cart (`src/lib/preferences.ts`, `src/lib/signup-draft.ts`, `src/lib/whatsapp-templates.ts`, `src/stores/cart-store.ts`)
- No Redis or external cache

## Authentication & Identity

**Auth Provider:**
- Supabase Auth
  - Email/password sign-in and sign-up in `src/routes/auth.tsx` and `src/components/signup-wizard.tsx`
  - OAuth/email callback route: `src/routes/auth.callback.tsx`
  - Password reset: `src/routes/reset-password.tsx`
  - Session listener: single filtered `onAuthStateChange` subscription in `src/routes/__root.tsx`
  - Context/provider: `src/lib/auth-context.ts`
  - Route guard: `src/components/require-auth.tsx`
  - Server-side helpers: `src/integrations/supabase/auth-middleware.ts`
  - Roles: `owner`, `manager`, `agent`, `stock_keeper` stored in `public.user_roles` and enforced by RLS

## Monitoring & Observability

**Error Tracking:**
- Lovable error reporting shim in `src/lib/lovable-error-reporting.ts`
- Server-side error capture in `src/lib/error-capture.ts`, surfaced by the SSR wrapper in `src/server.ts`
- Route-level error UI in `src/routes/__root.tsx` and `src/lib/error-page.ts`

**Logs:**
- `console.*` plus the error-capture wrapper
- Persistent integration logs in Postgres: `public.intake_logs` (webhook intake) and `public.carrier_logs` (carrier calls)
- Carrier diagnostics redact credentials with `supabase/functions/_shared/carriers/redact.ts`

## CI/CD & Deployment

**Hosting:**
- Lovable Cloud at `https://coddz-arabic-merchant-hub.lovable.app`
- TanStack Start SSR bundle built with Nitro (Cloudflare target)
- GitHub `main` syncs both ways with the Lovable editor (`README.md`, `AGENTS.md`)

**CI Pipeline:**
- GitHub Actions in `.github/workflows/ci.yml`
- Triggers on pushes and pull requests to `main`
- Steps: Bun install with frozen lockfile, `bun run lint`, `bun run test`, `bun run build` with placeholder Supabase env values

## Environment Configuration

**Required env vars:**
- `VITE_SUPABASE_URL` - Supabase project URL for browser and SSR code
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Supabase publishable/anon key
- `VITE_SUPABASE_PROJECT_ID` - project identifier used by Supabase tooling/client
- `SUPABASE_URL` - available to edge functions at runtime
- `SUPABASE_SERVICE_ROLE_KEY` - service-role key for edge functions; must never reach browser code

**Secrets location:**
- `.env` exists in the repo root and is intentionally committed for Lovable `VITE_*` build values (`.gitignore`); contents are not reproduced here
- Production secrets are managed in Lovable/Supabase, not in the repo
- Carrier credentials live server-side in `public.carrier_credentials`; integration webhook secrets live in `public.integration_secrets`
- API keys are stored hashed in `public.api_keys` and created through the `create_api_key` RPC

## Webhooks & Callbacks

**Incoming:**
- `POST /functions/v1/ingest-order` - generic storefront order intake, API-key authenticated
- `POST /functions/v1/ingest-shopify` - Shopify order webhook, HMAC authenticated
- `POST /functions/v1/ingest-woocommerce` - WooCommerce order webhook, HMAC authenticated
- `POST /functions/v1/carrier-webhook` - ZR Express parcel status webhook, Svix HMAC authenticated

**Outgoing:**
- ZR Express REST calls for parcel creation, tracking sync, cancellation, territory/hub search (`supabase/functions/_shared/carriers/zrexpress.ts`)
- Shopify Storefront GraphQL calls from the checkout flow (`src/lib/shopify.tsx`)
- Supabase Auth email delivery through Resend SMTP (configured in the hosted Supabase dashboard)
- WhatsApp deep links opened in the browser (no server callback)

---

*Integration audit: 2026-12-06*
