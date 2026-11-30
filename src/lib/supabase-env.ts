// Lovable reserves the plain SUPABASE_* secret names for its own connector.
// The generated Supabase client still reads those names on the server, so
// mirror the browser-safe VITE_* values into them before the client is used.
const viteUrl =
  import.meta.env["VITE_SUPABASE_URL"] ||
  (typeof process !== "undefined" && process.env
    ? process.env["VITE_SUPABASE_URL"]
    : undefined);
const vitePublishableKey =
  import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
  (typeof process !== "undefined" && process.env
    ? process.env["VITE_SUPABASE_PUBLISHABLE_KEY"]
    : undefined);

const url = viteUrl;
const publishableKey = vitePublishableKey;

if (typeof process !== "undefined" && process.env) {
  if (!process.env["SUPABASE_URL"] && url) {
    process.env["SUPABASE_URL"] = url;
  }
  if (!process.env["SUPABASE_PUBLISHABLE_KEY"] && publishableKey) {
    process.env["SUPABASE_PUBLISHABLE_KEY"] = publishableKey;
  }
}
