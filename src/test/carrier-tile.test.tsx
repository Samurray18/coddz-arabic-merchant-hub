import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { CARRIER_BRAND } from "@/lib/coddz";
import { CarrierTile } from "@/components/carrier-logo";

function tileFor(carrier: string): HTMLElement {
  return document.querySelector(`[data-carrier="${carrier}"]`) as HTMLElement;
}

describe("CarrierTile", () => {
  it.each(Object.entries(CARRIER_BRAND))("uses the %s brand background", (key, color) => {
    render(<CarrierTile carrier={key} />);
    expect(tileFor(key)).toHaveStyle({ backgroundColor: color });
  });

  it.each([
    ["ZR Express", CARRIER_BRAND["zrexpress"]],
    ["Maystro Delivery", CARRIER_BRAND["maystro"]],
  ])("resolves the display name %s to its brand background", (name, color) => {
    render(<CarrierTile carrier={name} />);
    expect(tileFor(name)).toHaveStyle({ backgroundColor: color });
  });

  it("keeps the Material Symbols fallback for Procolis", () => {
    render(<CarrierTile carrier="Procolis" />);
    const tile = tileFor("Procolis");
    expect(tile).toHaveClass("bg-primary-container", "text-on-primary-container");
    expect(within(tile).getByText("package_2")).toBeInTheDocument();
    expect(within(tile).queryByRole("img")).not.toBeInTheDocument();
  });

  it("fills the tile with an unpadded image", () => {
    render(<CarrierTile carrier="DHD" size="md" />);
    const image = screen.getByRole("img", { name: "DHD" });
    expect(image.className).toBe("block h-full w-full object-cover");
    expect(image.className).not.toMatch(/(^|\s)p-\d/);
    expect(image.getAttribute("style")).toBeNull();
    expect(tileFor("DHD")).toHaveClass("h-12", "w-12", "rounded-lg");
  });

  it("keeps small tiles square", () => {
    render(<CarrierTile carrier="Guepex" size="xs" />);
    const tile = tileFor("Guepex");
    expect(tile).toHaveClass("h-5", "w-5", "rounded-md", "border", "border-outline-variant");
  });
});
