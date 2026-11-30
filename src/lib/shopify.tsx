import { formatDA, type Lang3 } from "@/lib/coddz";
import { toast } from "sonner";

export const SHOPIFY_API_VERSION = "2026-10";
export const SHOPIFY_STORE_PERMANENT_DOMAIN = "codyou-eux1k-tb5n10pi.myshopify.com";
export const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
const SHOPIFY_STOREFRONT_TOKEN = "b90fbd5244b084549ef9c2615f02887c";

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifySelectedOption {
  name: string;
  value: string;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  price: ShopifyMoney;
  availableForSale: boolean;
  selectedOptions: ShopifySelectedOption[];
}

export interface ShopifyImage {
  url: string;
  altText: string | null;
}

export interface ShopifyProductNode {
  id: string;
  title: string;
  description: string;
  handle: string;
  priceRange: { minVariantPrice: ShopifyMoney };
  images: { edges: Array<{ node: ShopifyImage }> };
  variants: { edges: Array<{ node: ShopifyVariant }> };
  options: Array<{ name: string; values: string[] }>;
}

export interface ShopifyProduct {
  node: ShopifyProductNode;
}

export interface CartLineResult {
  id: string;
  merchandiseId: string;
}

export interface ShopifyUserError {
  field: string[] | null;
  message: string;
}

/** Renders a Shopify money amount the way the rest of the app shows prices. */
export function formatShopifyPrice(money: ShopifyMoney, lang: Lang3 = "ar"): string {
  const value = Number(money.amount);
  const safe = Number.isFinite(value) ? value : 0;

  if (money.currencyCode === "DZD") return formatDA(safe, lang);

  return `${safe.toFixed(2)} ${money.currencyCode}`;
}

const PRODUCT_FIELDS = `
  id
  title
  description
  handle
  priceRange { minVariantPrice { amount currencyCode } }
  images(first: 5) { edges { node { url altText } } }
  variants(first: 10) {
    edges {
      node {
        id
        title
        price { amount currencyCode }
        availableForSale
        selectedOptions { name value }
      }
    }
  }
  options { name values }
`;

export const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges { node { ${PRODUCT_FIELDS} } }
    }
  }
`;

export const PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) { ${PRODUCT_FIELDS} }
  }
`;

export const CART_QUERY = `
  query cart($id: ID!) {
    cart(id: $id) { id totalQuantity }
  }
`;

export const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        lines(first: 100) { edges { node { id merchandise { ... on ProductVariant { id } } } } }
      }
      userErrors { field message }
    }
  }
`;

export const CART_LINES_ADD_MUTATION = `
  mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        lines(first: 100) { edges { node { id merchandise { ... on ProductVariant { id } } } } }
      }
      userErrors { field message }
    }
  }
`;

export const CART_LINES_UPDATE_MUTATION = `
  mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { id }
      userErrors { field message }
    }
  }
`;

export const CART_LINES_REMOVE_MUTATION = `
  mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { id }
      userErrors { field message }
    }
  }
`;

/** Adds the query parameter Shopify needs so checkout opens without a storefront password. */
export function formatCheckoutUrl(checkoutUrl: string): string {
  try {
    const url = new URL(checkoutUrl);
    url.searchParams.set("channel", "online_store");
    return url.toString();
  } catch {
    return checkoutUrl;
  }
}

/** True when Shopify says the cart no longer exists, so the local cart must be dropped. */
export function isCartNotFoundError(userErrors: ShopifyUserError[]): boolean {
  return userErrors.some(
    (error) =>
      error.message.toLowerCase().includes("cart not found") ||
      error.message.toLowerCase().includes("does not exist"),
  );
}

export async function storefrontApiRequest<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T | null> {
  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (response.status === 402) {
    toast.error("Shopify: Payment required", {
      description: (
        <>
          <span>
            Shopify API access requires an active Shopify billing plan. Your store needs to be
            upgraded to a paid plan. Visit{" "}
            <a
              href="https://admin.shopify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-affirmative-primary hover:underline"
            >
              https://admin.shopify.com
            </a>{" "}
            to upgrade.
          </span>
        </>
      ),
    });
    return null;
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = (await response.json()) as {
    data?: T;
    errors?: Array<{ message: string }>;
  };

  if (data.errors) {
    throw new Error(`Error calling Shopify: ${data.errors.map((e) => e.message).join(", ")}`);
  }

  return data.data ?? null;
}

export async function fetchShopifyProducts(first = 250, query?: string): Promise<ShopifyProduct[]> {
  const data = await storefrontApiRequest<{
    products: { edges: Array<{ node: ShopifyProductNode }> };
  }>(PRODUCTS_QUERY, query ? { first, query } : { first });

  return (data?.products?.edges ?? []).map((edge) => ({ node: edge.node }));
}

export async function fetchShopifyProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  const data = await storefrontApiRequest<{ productByHandle: ShopifyProductNode | null }>(
    PRODUCT_BY_HANDLE_QUERY,
    { handle },
  );

  return data?.productByHandle ? { node: data.productByHandle } : null;
}

export type CartProbe =
  | { status: "ok"; totalQuantity: number }
  | { status: "missing" }
  | { status: "unknown" };

/**
 * Asks Shopify how many units the cart still holds. "unknown" means the request
 * itself failed (e.g. billing), so the locally saved cart must be kept.
 */
export async function probeCart(cartId: string): Promise<CartProbe> {
  const data = await storefrontApiRequest<{ cart: { id: string; totalQuantity: number } | null }>(
    CART_QUERY,
    { id: cartId },
  );

  if (!data) return { status: "unknown" };
  if (!data.cart) return { status: "missing" };
  return { status: "ok", totalQuantity: data.cart.totalQuantity };
}

export interface CartCreateResult {
  cartId: string;
  checkoutUrl: string;
  lineId: string;
}

export async function createShopifyCart(input: {
  variantId: string;
  quantity: number;
}): Promise<CartCreateResult | null> {
  const data = await storefrontApiRequest<{
    cartCreate: {
      cart: {
        id: string;
        checkoutUrl: string;
        lines: { edges: Array<{ node: CartLineResult }> };
      } | null;
      userErrors: ShopifyUserError[];
    } | null;
  }>(CART_CREATE_MUTATION, {
    input: { lines: [{ quantity: input.quantity, merchandiseId: input.variantId }] },
  });

  const result = data?.cartCreate;
  if (result?.userErrors?.length) {
    console.error("Cart creation failed:", result.userErrors);
    return null;
  }

  const cart = result?.cart;
  if (!cart?.checkoutUrl) return null;

  const lineId = cart.lines.edges[0]?.node?.id;
  if (!lineId) return null;

  return { cartId: cart.id, checkoutUrl: formatCheckoutUrl(cart.checkoutUrl), lineId };
}

export interface CartLineMutationResult {
  success: boolean;
  lineId?: string;
  cartNotFound?: boolean;
}

export async function addLineToShopifyCart(
  cartId: string,
  input: { variantId: string; quantity: number },
): Promise<CartLineMutationResult> {
  const data = await storefrontApiRequest<{
    cartLinesAdd: {
      cart: { lines: { edges: Array<{ node: CartLineResult }> } } | null;
      userErrors: ShopifyUserError[];
    } | null;
  }>(CART_LINES_ADD_MUTATION, {
    cartId,
    lines: [{ quantity: input.quantity, merchandiseId: input.variantId }],
  });

  const userErrors = data?.cartLinesAdd?.userErrors ?? [];
  if (isCartNotFoundError(userErrors)) return { success: false, cartNotFound: true };
  if (userErrors.length > 0) {
    console.error("Add line failed:", userErrors);
    return { success: false };
  }

  const lines = data?.cartLinesAdd?.cart?.lines?.edges ?? [];
  const newLine = lines.find((line) => line.node.merchandiseId === input.variantId);

  if (!newLine) return { success: true };
  return { success: true, lineId: newLine.node.id };
}

export async function updateShopifyCartLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<CartLineMutationResult> {
  const data = await storefrontApiRequest<{
    cartLinesUpdate: { cart: { id: string } | null; userErrors: ShopifyUserError[] } | null;
  }>(CART_LINES_UPDATE_MUTATION, { cartId, lines: [{ id: lineId, quantity }] });

  const userErrors = data?.cartLinesUpdate?.userErrors ?? [];
  if (isCartNotFoundError(userErrors)) return { success: false, cartNotFound: true };
  if (userErrors.length > 0) {
    console.error("Update line failed:", userErrors);
    return { success: false };
  }

  return { success: true };
}

export async function removeLineFromShopifyCart(
  cartId: string,
  lineId: string,
): Promise<CartLineMutationResult> {
  const data = await storefrontApiRequest<{
    cartLinesRemove: { cart: { id: string } | null; userErrors: ShopifyUserError[] } | null;
  }>(CART_LINES_REMOVE_MUTATION, { cartId, lineIds: [lineId] });

  const userErrors = data?.cartLinesRemove?.userErrors ?? [];
  if (isCartNotFoundError(userErrors)) return { success: false, cartNotFound: true };
  if (userErrors.length > 0) {
    console.error("Remove line failed:", userErrors);
    return { success: false };
  }

  return { success: true };
}
