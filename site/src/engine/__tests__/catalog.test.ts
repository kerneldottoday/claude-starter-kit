import { CATALOG, CATEGORIES } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { validateCatalog, validateArchetypes } from "../validate";
import type { CatalogItem } from "../types";

describe("catalog data", () => {
  it("passes schema and integrity checks", () => {
    expect(() => validateCatalog(CATALOG, CATEGORIES)).not.toThrow();
  });

  it("stays small: 20 entries max", () => {
    expect(CATALOG.length).toBeLessThanOrEqual(20);
  });

  it("never needs an API key", () => {
    const text = JSON.stringify(CATALOG).toLowerCase();
    expect(text).not.toMatch(/api[ _-]?key/);
  });

  it("has every essential locked and every locked item in essentials", () => {
    for (const item of CATALOG) {
      expect(item.locked === true).toBe(item.category === "essentials");
    }
  });

  it("uses only https sources", () => {
    for (const item of CATALOG) expect(item.source.startsWith("https://")).toBe(true);
  });

  it("puts every claude.ai connector in the shared block: a name, no steps of its own", () => {
    const connectors = CATALOG.filter((i) => i.kind === "connector");
    expect(connectors.length).toBeGreaterThanOrEqual(4);
    for (const c of connectors) {
      expect(c.connector, c.id).toBeTruthy();
      expect(c.setup, c.id).toEqual([]);
    }
  });

  it("says what a tool changes outside the Claude folder whenever Claude runs a command for it", () => {
    for (const item of CATALOG) {
      if (item.setup.some((s) => s.by === "claude")) expect(item.outside, item.id).toBeTruthy();
    }
  });

  it("archetypes reference existing, non-locked items", () => {
    expect(() => validateArchetypes(ARCHETYPES, CATALOG)).not.toThrow();
    expect(ARCHETYPES).toHaveLength(5);
  });
});

describe("validateCatalog", () => {
  const base: CatalogItem = {
    id: "x",
    name: "X",
    blurb: "Does x",
    category: "write",
    kind: "builtin",
    os: ["mac", "windows"],
    needsAccount: null,
    source: "https://example.com",
    verifiedAt: null,
    setup: [],
    forClaude: "x",
  };

  it("rejects duplicate ids", () => {
    expect(() => validateCatalog([base, base], CATEGORIES)).toThrow(/duplicate id: x/);
  });

  it("rejects an unknown category", () => {
    const bad = { ...base, category: "nope" } as unknown as CatalogItem;
    expect(() => validateCatalog([bad], CATEGORIES)).toThrow();
  });

  it("rejects a malformed verifiedAt date", () => {
    expect(() => validateCatalog([{ ...base, verifiedAt: "22/11/2026" }], CATEGORIES)).toThrow();
  });

  it("rejects a setup step for an OS the item does not support", () => {
    const bad: CatalogItem = {
      ...base,
      os: ["mac"],
      setup: [{ by: "claude", run: "echo hi", os: "windows" }],
    };
    expect(() => validateCatalog([bad], CATEGORIES)).toThrow(/x: setup step for unsupported os windows/);
  });

  it("rejects a non-builtin item without setup steps", () => {
    expect(() => validateCatalog([{ ...base, kind: "mcp" }], CATEGORIES)).toThrow(/x: no setup steps/);
  });

  it("rejects a connector without its claude.ai name, and a name on anything else", () => {
    expect(() => validateCatalog([{ ...base, kind: "connector" }], CATEGORIES)).toThrow(/x: a connector needs its claude\.ai name/);
    expect(() => validateCatalog([{ ...base, connector: "X" }], CATEGORIES)).toThrow(/only a connector has one/);
  });

  it("rejects a connector that brings its own setup steps", () => {
    const bad: CatalogItem = { ...base, kind: "connector", connector: "X", setup: [{ by: "claude", run: "echo hi" }] };
    expect(() => validateCatalog([bad], CATEGORIES)).toThrow(/connectors are set up together/);
  });

  it("accepts a connector with a name and no steps", () => {
    expect(() => validateCatalog([{ ...base, kind: "connector", connector: "X" }], CATEGORIES)).not.toThrow();
  });

  it("rejects a control character hidden in a note", () => {
    expect(() => validateCatalog([{ ...base, note: "beware" }], CATEGORIES)).toThrow(/control character/);
  });

  it("rejects a command containing a control character", () => {
    const bad: CatalogItem = { ...base, setup: [{ by: "claude", run: "echo \u0008hi" }] };
    expect(() => validateCatalog([bad], CATEGORIES)).toThrow(/control character/);
  });
});

describe("validateArchetypes", () => {
  it("rejects a pick that does not exist", () => {
    const [first] = ARCHETYPES;
    if (!first) throw new Error("no archetypes");
    const bad = [{ ...first, picks: ["ghost"] }];
    expect(() => validateArchetypes(bad, CATALOG)).toThrow(/unknown pick ghost/);
  });

  it("rejects a locked pick (essentials are implicit)", () => {
    const [first] = ARCHETYPES;
    const locked = CATALOG.find((i) => i.locked);
    if (!first || !locked) throw new Error("fixture missing");
    const bad = [{ ...first, picks: [locked.id] }];
    expect(() => validateArchetypes(bad, CATALOG)).toThrow(/locked pick/);
  });
});
