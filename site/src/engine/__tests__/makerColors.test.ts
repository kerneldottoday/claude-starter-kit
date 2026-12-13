import { CATALOG } from "../catalog";
import { MAKER_COLOR, makerColor } from "../makerColors";
import type { CatalogItem } from "../types";

describe("maker colours", () => {
  it("every tool of the catalog has its maker's colour, and community tools have none", () => {
    for (const item of CATALOG) {
      const color = makerColor(item);
      if (item.origin === "community") expect(color, item.id).toBeNull();
      else expect(color, item.id).toMatch(/^#[0-9A-F]{6}$/);
    }
  });

  it("Startite wears the mascot's pink and Anthropic its clay orange", () => {
    expect(makerColor(CATALOG.find((i) => i.origin === "startite") as CatalogItem)).toBe("#FF3D7F");
    expect(makerColor(CATALOG.find((i) => i.origin === "anthropic") as CatalogItem)).toBe("#D97757");
  });

  it("no colour is left over for a maker that is no longer in the catalog", () => {
    const used = new Set(CATALOG.flatMap((i) => (i.origin === "maker" && i.by ? [i.by] : [])));
    for (const maker of Object.keys(MAKER_COLOR).filter((m) => m !== "Anthropic" && m !== "Startite")) {
      expect(used.has(maker), maker).toBe(true);
    }
  });

  it("a new maker without a colour is caught", () => {
    const stray = { ...CATALOG[0], origin: "maker", by: "Nobody Inc" } as CatalogItem;
    expect(() => makerColor(stray)).toThrow(/No colour for maker "Nobody Inc"/);
  });
});
