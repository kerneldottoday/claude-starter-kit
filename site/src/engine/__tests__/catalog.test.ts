import { CATALOG, CATEGORIES, PACKS } from "../catalog";
import { needsGit } from "../selection";
import { ARCHETYPES } from "../archetypes";
import { validateCatalog, validateArchetypes } from "../validate";
import type { CatalogItem } from "../types";

describe("catalog data", () => {
  it("passes schema and integrity checks", () => {
    expect(() => validateCatalog(CATALOG, CATEGORIES)).not.toThrow();
  });

  it("stays small: 24 entries max", () => {
    expect(CATALOG.length).toBeLessThanOrEqual(24);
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
    expect(ARCHETYPES).toHaveLength(8);
  });

  it("says who makes every tool", () => {
    for (const item of CATALOG) {
      if (item.origin === "maker" || item.origin === "community") expect(item.by, item.id).toBeTruthy();
      else expect(item.by, item.id).toBeUndefined();
    }
  });

  it("keeps community tools on their own shelf, out of every profile", () => {
    const community = CATALOG.filter((i) => i.origin === "community");
    expect(community.map((i) => i.id)).toEqual(["marketing", "scrapling"]);
    for (const item of community) {
      expect(item.category, item.id).toBe("community");
      expect(item.locked, item.id).toBeUndefined();
      for (const a of ARCHETYPES) expect(a.picks, `${a.id} / ${item.id}`).not.toContain(item.id);
    }
  });

  it("offers a community tool to a profile without ticking it", () => {
    const marketer = ARCHETYPES.find((a) => a.id === "marketer");
    expect(marketer?.suggests).toEqual(["marketing"]);
    expect(marketer?.picks).not.toContain("marketing");
  });

  it("gives every pack member a pack that exists and no steps of its own", () => {
    const members = CATALOG.filter((i) => i.pack !== undefined);
    expect(members.map((i) => i.id)).toEqual(["long-docs", "web-design", "posters", "skill-maker"]);
    for (const m of members) {
      expect(PACKS.some((p) => p.id === m.pack), m.id).toBe(true);
      expect(m.setup, m.id).toEqual([]);
      expect(m.origin, m.id).toBe("anthropic");
    }
  });

  it("asks for Git on Windows for every tool installed as a plugin, and for GitHub", () => {
    const withGit = CATALOG.filter((i) => i.needsGit).map((i) => i.id);
    expect(withGit).toEqual(["documents", "github", "long-docs", "web-design", "posters", "skill-maker", "marketing"]);
    expect(needsGit(CATALOG, ["home-base", "gmail"])).toBe(false);
    expect(needsGit(CATALOG, ["home-base", "posters"])).toBe(true);
  });

  it("does not offer on Linux a tool whose steps need one that is missing there", () => {
    const linux = CATALOG.filter((i) => i.os.includes("linux")).map((i) => i.id);
    for (const id of ["github", "vercel", "scrapling"]) expect(linux).not.toContain(id);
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
    origin: "anthropic",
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

  it("rejects a maker or community tool that does not say who makes it, and a name on anything else", () => {
    expect(() => validateCatalog([{ ...base, origin: "maker" }], CATEGORIES)).toThrow(/"by" goes with a maker or community tool/);
    expect(() => validateCatalog([{ ...base, by: "Someone" }], CATEGORIES)).toThrow(/"by" goes with a maker or community tool/);
  });

  it("rejects a community tool outside the community shelf, and an official one inside it", () => {
    expect(() => validateCatalog([{ ...base, origin: "community", by: "Someone" }], CATEGORIES)).toThrow(/community tools live in the community category/);
    expect(() => validateCatalog([{ ...base, category: "community" }], CATEGORIES)).toThrow(/community tools live in the community category/);
  });

  it("rejects a locked community tool", () => {
    const bad: CatalogItem = { ...base, origin: "community", by: "Someone", category: "community", locked: true };
    expect(() => validateCatalog([bad], CATEGORIES)).toThrow(/never locked/);
  });

  it("rejects an unknown pack, and a pack member with steps of its own", () => {
    const pack = { id: "p", name: "P", run: "echo p", outside: "x", note: "x" };
    const member: CatalogItem = { ...base, kind: "skill", pack: "p" };
    expect(() => validateCatalog([member], CATEGORIES, [pack])).not.toThrow();
    expect(() => validateCatalog([{ ...member, pack: "ghost" }], CATEGORIES, [pack])).toThrow(/unknown pack ghost/);
    expect(() => validateCatalog([{ ...member, setup: [{ by: "claude", run: "echo hi" }] }], CATEGORIES, [pack])).toThrow(/a pack member takes no setup steps/);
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

  it("rejects a community pick: a profile never ticks one", () => {
    const [first] = ARCHETYPES;
    if (!first) throw new Error("no archetypes");
    expect(() => validateArchetypes([{ ...first, picks: ["marketing"] }], CATALOG)).toThrow(/community pick marketing/);
  });

  it("rejects a suggestion that is not a community tool", () => {
    const [first] = ARCHETYPES;
    if (!first) throw new Error("no archetypes");
    expect(() => validateArchetypes([{ ...first, suggests: ["canva"] }], CATALOG)).toThrow(/canva is not a community tool/);
  });
});
