import { beforeEach, describe, expect, it } from "vitest";
import {
  clearSignupDraft,
  readSignupDraft,
  saveSignupDraft,
  SIGNUP_DRAFT_STORAGE_KEY,
  signupDraftLogoFile,
  type SignupDraft,
} from "@/lib/signup-draft";

const draft: SignupDraft = {
  email: "amel@example.com",
  storeName: "بوتيك أمل",
  domain: "boutik-aml",
  category: "fashion",
  wilaya: "16 - Alger",
  municipality: "باب الزوار",
  pickupAddress: "حي 05 جويلية",
  pickupMode: "warehouse",
  carriers: ["yalidine", "zrexpress"],
  savedAt: Date.now(),
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("signup draft storage", () => {
  it("saves and reads the pending store details", () => {
    saveSignupDraft(draft);
    expect(readSignupDraft("amel@example.com")).toEqual(draft);
  });

  it("does not restore a draft for a different account", () => {
    saveSignupDraft(draft);
    expect(readSignupDraft("other@example.com")).toBeNull();
  });

  it("drops expired drafts", () => {
    window.localStorage.setItem(
      SIGNUP_DRAFT_STORAGE_KEY,
      JSON.stringify({ ...draft, savedAt: Date.now() - 8 * 24 * 60 * 60 * 1000 }),
    );
    expect(readSignupDraft("amel@example.com")).toBeNull();
    expect(window.localStorage.getItem(SIGNUP_DRAFT_STORAGE_KEY)).toBeNull();
  });

  it("keeps the non-image details when the logo is too large", () => {
    saveSignupDraft({
      ...draft,
      logoDataUrl: `data:image/png;base64,${"a".repeat(1_500_001)}`,
      logoName: "logo.png",
    });
    const restored = readSignupDraft("amel@example.com");
    expect(restored?.storeName).toBe(draft.storeName);
    expect(restored?.logoDataUrl).toBeUndefined();
  });

  it("turns a saved data URL into an uploadable file", () => {
    saveSignupDraft({
      ...draft,
      logoDataUrl: "data:image/png;base64,iVBORw0KGgo=",
      logoName: "boutik.png",
    });
    const file = signupDraftLogoFile(readSignupDraft("amel@example.com"));
    expect(file).toBeInstanceOf(File);
    expect(file?.name).toBe("boutik.png");
    expect(file?.type).toBe("image/png");
  });

  it("clears the draft after onboarding finishes", () => {
    saveSignupDraft(draft);
    clearSignupDraft();
    expect(window.localStorage.getItem(SIGNUP_DRAFT_STORAGE_KEY)).toBeNull();
  });
});
