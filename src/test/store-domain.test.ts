import { describe, expect, it } from "vitest";
import { isValidStoreDomain, sanitizeStoreDomain, slugifyStoreName } from "@/lib/store-domain";

describe("store domain helpers", () => {
  it("transliterates Arabic store names instead of falling back", () => {
    expect(slugifyStoreName("بوتيك أمل")).toBe("boutik-aml");
    expect(slugifyStoreName("متجر الواحة")).not.toBe("my-shop");
  });

  it("keeps Latin names and falls back for empty slugs", () => {
    expect(slugifyStoreName("Amel Store")).toBe("amel-store");
    expect(slugifyStoreName("!!!")).toBe("my-shop");
  });

  it("sanitizes manually typed domains", () => {
    expect(sanitizeStoreDomain(" My Shop!! ")).toBe("my-shop");
    expect(sanitizeStoreDomain("---a--b---")).toBe("a-b");
    expect(sanitizeStoreDomain("متجر")).toBe("mtjr");
  });

  it("validates the allowed domain shape", () => {
    expect(isValidStoreDomain("my-shop")).toBe(true);
    expect(isValidStoreDomain("a")).toBe(true);
    expect(isValidStoreDomain("shop123")).toBe(true);
    expect(isValidStoreDomain("")).toBe(false);
    expect(isValidStoreDomain("-shop")).toBe(false);
    expect(isValidStoreDomain("shop-")).toBe(false);
    expect(isValidStoreDomain("my shop")).toBe(false);
    expect(isValidStoreDomain("shop.dz")).toBe(false);
  });
});
