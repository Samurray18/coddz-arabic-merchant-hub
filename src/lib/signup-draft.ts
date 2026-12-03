export interface SignupDraft {
  email: string;
  storeName: string;
  domain: string;
  category: string;
  wilaya: string;
  municipality: string;
  pickupAddress: string;
  pickupMode: "warehouse" | "office";
  carriers: string[];
  logoDataUrl?: string;
  logoName?: string;
  savedAt: number;
}

export const SIGNUP_DRAFT_STORAGE_KEY = "codyou.signup.pendingDraft";

const DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
/** Keep the draft small; the auth metadata still carries the non-image fields. */
const LOGO_DATA_URL_MAX_LENGTH = 1_500_000;

function storage(): Storage | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function saveSignupDraft(draft: SignupDraft): void {
  const store = storage();
  if (!store) return;
  const safe: SignupDraft = { ...draft };
  if (safe.logoDataUrl && safe.logoDataUrl.length > LOGO_DATA_URL_MAX_LENGTH) {
    delete safe.logoDataUrl;
    delete safe.logoName;
  }
  try {
    store.setItem(SIGNUP_DRAFT_STORAGE_KEY, JSON.stringify(safe));
  } catch {
    // A full storage area must not block account creation.
  }
}

export function readSignupDraft(email?: string | null): SignupDraft | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(SIGNUP_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<SignupDraft> | null;
    if (!value || typeof value !== "object") return null;
    if (typeof value.savedAt !== "number" || Date.now() - value.savedAt > DRAFT_MAX_AGE_MS) {
      store.removeItem(SIGNUP_DRAFT_STORAGE_KEY);
      return null;
    }
    if (email && value.email && value.email.toLowerCase() !== email.toLowerCase()) return null;
    return {
      email: typeof value.email === "string" ? value.email : "",
      storeName: typeof value.storeName === "string" ? value.storeName : "",
      domain: typeof value.domain === "string" ? value.domain : "",
      category: typeof value.category === "string" ? value.category : "",
      wilaya: typeof value.wilaya === "string" ? value.wilaya : "",
      municipality: typeof value.municipality === "string" ? value.municipality : "",
      pickupAddress: typeof value.pickupAddress === "string" ? value.pickupAddress : "",
      pickupMode: value.pickupMode === "office" ? "office" : "warehouse",
      carriers: Array.isArray(value.carriers)
        ? value.carriers.filter((carrier): carrier is string => typeof carrier === "string")
        : [],
      ...(typeof value.logoDataUrl === "string" ? { logoDataUrl: value.logoDataUrl } : {}),
      ...(typeof value.logoName === "string" ? { logoName: value.logoName } : {}),
      savedAt: value.savedAt,
    };
  } catch {
    return null;
  }
}

export function clearSignupDraft(): void {
  try {
    storage()?.removeItem(SIGNUP_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
}

/** Converts the draft preview back into a File for the onboarding upload. */
export function signupDraftLogoFile(draft: SignupDraft | null): File | null {
  if (!draft?.logoDataUrl || typeof File === "undefined") return null;
  const match = /^data:([^;,]+)?(;base64)?,(.*)$/.exec(draft.logoDataUrl);
  if (!match) return null;
  try {
    const mime = match[1] || "image/png";
    const isBase64 = Boolean(match[2]);
    const payload = match[3] ?? "";
    const binary = isBase64 ? atob(payload) : decodeURIComponent(payload);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return new File([bytes], draft.logoName || "logo.png", { type: mime });
  } catch {
    return null;
  }
}
