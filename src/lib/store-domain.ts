const ARABIC_LATIN: Readonly<Record<string, string>> = {
  أ: "a",
  إ: "i",
  آ: "a",
  ٱ: "a",
  ا: "a",
  ب: "b",
  ت: "t",
  ث: "th",
  ج: "j",
  ح: "h",
  خ: "kh",
  د: "d",
  ذ: "dh",
  ر: "r",
  ز: "z",
  س: "s",
  ش: "ch",
  ص: "s",
  ض: "d",
  ط: "t",
  ظ: "z",
  ع: "a",
  غ: "gh",
  ف: "f",
  ق: "q",
  ك: "k",
  ل: "l",
  م: "m",
  ن: "n",
  ه: "h",
  و: "ou",
  ي: "i",
  ى: "a",
  ة: "a",
  ؤ: "ou",
  ئ: "i",
  ء: "",
};

export const STORE_DOMAIN_MAX_LENGTH = 40;

function toLatin(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u0600-\u06ff]/g, (letter) => ARABIC_LATIN[letter] ?? "");
}

/** Turns a store name into a lowercase ASCII slug suitable for a domain. */
export function slugifyStoreName(value: string): string {
  const slug = toLatin(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, STORE_DOMAIN_MAX_LENGTH)
    .replace(/-+$/, "");
  return slug || "my-shop";
}

/** Keeps a manually typed domain in the allowed ASCII slug shape. */
export function sanitizeStoreDomain(value: string): string {
  return toLatin(value)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+/, "")
    .slice(0, STORE_DOMAIN_MAX_LENGTH)
    .replace(/-+$/, "");
}

/** A domain must be 1-40 chars, start/end with a letter or digit, and use no spaces. */
export function isValidStoreDomain(value: string): boolean {
  return /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/.test(value);
}
