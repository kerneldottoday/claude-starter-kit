import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CATALOG, CATEGORIES, DIRECTORY_URL, PACKS, SOUND_COMMAND, STATUSLINE_REQUEST } from "../catalog";
import { needsGit } from "../selection";
import { ARCHETYPES } from "../archetypes";
import { validateCatalog, validateArchetypes } from "../validate";
import type { CatalogItem } from "../types";

describe("catalog data", () => {
  it("passes schema and integrity checks", () => {
    expect(() => validateCatalog(CATALOG, CATEGORIES)).not.toThrow();
  });

  it("stays small: 38 entries max", () => {
    expect(CATALOG.length).toBeLessThanOrEqual(38);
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
    // A skill or the Startite sound downloaded into this folder, or the sound played once: nothing changes outside.
    const staysInside = (run: string) =>
      /^curl(\.exe)? -fsSL --create-dirs -o \.claude\/(skills|sounds)\//.test(run) || Object.values(SOUND_COMMAND).includes(run);
    for (const item of CATALOG) {
      const runs = item.setup.flatMap((s) => (s.by === "claude" ? [s.run] : []));
      if (runs.length > 0 && !runs.every(staysInside)) expect(item.outside, item.id).toBeTruthy();
      if (runs.length > 0 && runs.every(staysInside)) expect(item.outside, item.id).toBeUndefined();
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
    expect(community.map((i) => i.id)).toEqual(["marketing", "humanizer", "scrapling", "react-grab"]);
    for (const item of community) {
      expect(item.category, item.id).toBe("community");
      expect(item.locked, item.id).toBeUndefined();
      for (const a of ARCHETYPES) expect(a.picks, `${a.id} / ${item.id}`).not.toContain(item.id);
    }
  });

  it("offers a community tool to a profile without ticking it", () => {
    const marketer = ARCHETYPES.find((a) => a.id === "marketer");
    expect(marketer?.suggests).toEqual(["marketing", "humanizer"]);
    expect(ARCHETYPES.find((a) => a.id === "writer")?.suggests).toEqual(["humanizer"]);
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

  it("names the true maker of every connector: Google makes its own three, Anthropic makes Microsoft 365", () => {
    const makerOf = (id: string) => {
      const item = CATALOG.find((i) => i.id === id);
      return item?.origin === "maker" ? item.by : item?.origin;
    };
    for (const id of ["gmail", "google-calendar", "google-drive"]) expect(makerOf(id), id).toBe("Google");
    expect(makerOf("microsoft-365")).toBe("anthropic");
    expect(makerOf("todoist")).toBe("Doist");
    expect(makerOf("wolfram")).toBe("Wolfram Research");
    expect(makerOf("claude-academy")).toBe("anthropic");
  });

  it("takes from Claude's directory only tools with a free way in, and says which", () => {
    const added = ["todoist", "claude-academy", "wolfram", "unsplash", "marketing-anthropic"];
    for (const id of added) {
      const item = CATALOG.find((i) => i.id === id);
      expect(item, id).toBeDefined();
      expect(item?.verifiedAt, id).toBe("2026-12-13");
      expect(item?.needsAccount === null || /free/.test(item?.needsAccount ?? ""), id).toBe(true);
      expect(item?.origin, id).not.toBe("community");
    }
    for (const id of ["figma", "wordpress", "hubspot", "quizlet"]) expect(CATALOG.some((i) => i.id === id), id).toBe(false);
    expect(DIRECTORY_URL).toBe("https://claude.com/connectors");
  });

  it("adds the tools with no sign-in through one command Claude runs, no key and no login", () => {
    for (const id of ["claude-academy", "wolfram", "firecrawl"]) {
      const item = CATALOG.find((i) => i.id === id);
      expect(item?.needsAccount, id).toBeNull();
      expect(item?.setup, id).toHaveLength(1);
      const step = item?.setup[0];
      expect(step?.by === "claude" ? step.run : "", id).toMatch(/^claude mcp add --transport http [a-z-]+ https:\/\//);
      expect(item?.note, id).toMatch(/No account and no login/);
    }
  });

  it("sets the status bar up without a trip back to the page, and never replaces a bar already there", () => {
    const bar = CATALOG.find((i) => i.id === "status-bar");
    expect(bar?.note).toContain(STATUSLINE_REQUEST);
    expect(bar?.note).toMatch(/Set it up yourself: I type nothing/);
    expect(bar?.note).toMatch(/If a status bar is already set there, don't replace it/);
    expect(bar?.note).toMatch(/I choose Yes/);
    expect(bar?.note).toMatch(/bottom of START-HERE\.txt/);
    const texts = [bar?.note, ...(bar?.setup ?? []).map((s) => (s.by === "you" ? s.action : s.run))].join(" ");
    expect(texts).not.toMatch(/block D|Startite page|copied/);
    expect(STATUSLINE_REQUEST).toMatch(/do not install anything\.$/);
  });

  it("asks for Git on Windows for every tool installed as a plugin, and for GitHub", () => {
    const withGit = CATALOG.filter((i) => i.needsGit).map((i) => i.id);
    expect(withGit).toEqual([
      "documents", "notion", "github", "marketing-anthropic", "long-docs", "web-design", "posters", "skill-maker", "marketing", "humanizer",
    ]);
    expect(needsGit(CATALOG, ["home-base", "gmail"])).toBe(false);
    expect(needsGit(CATALOG, ["home-base", "posters"])).toBe(true);
  });

  it("does not offer on Linux a tool whose steps need one that is missing there", () => {
    const linux = CATALOG.filter((i) => i.os.includes("linux")).map((i) => i.id);
    for (const id of ["github", "vercel", "scrapling", "node", "playwright"]) expect(linux).not.toContain(id);
  });

  it("keeps the three Startite skills inside the Claude folder: one text file each, taken from the kit", () => {
    const raw = "https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills";
    for (const [id, author] of [["grill-me", "Melvyn Malherbe"], ["show-me", "Melvyn Malherbe"], ["teach", "Matt Pocock"]] as const) {
      const item = CATALOG.find((i) => i.id === id);
      expect(item?.origin, id).toBe("startite");
      expect(item?.kind, id).toBe("skill");
      expect(item?.os, id).toEqual(["mac", "windows", "linux"]);
      expect(item?.needsAccount, id).toBeNull();
      expect(item?.needsGit, id).toBeUndefined();
      const runs = (item?.setup ?? []).flatMap((s) => (s.by === "claude" ? [`${s.os}: ${s.run}`] : []));
      expect(runs, id).toEqual([
        `mac: curl -fsSL --create-dirs -o .claude/skills/${id}/SKILL.md ${raw}/${id}/SKILL.md`,
        `linux: curl -fsSL --create-dirs -o .claude/skills/${id}/SKILL.md ${raw}/${id}/SKILL.md`,
        `windows: curl.exe -fsSL --create-dirs -o .claude/skills/${id}/SKILL.md ${raw}/${id}/SKILL.md`,
      ]);
      expect(item?.note, id).toContain(`by ${author} (MIT licence)`);
      expect(item?.note, id).toMatch(/one small text file/);
      expect(item?.forClaude, id).toContain(`/${id}`);
    }
  });

  it("ships in the kit the very files those three commands download, with their licence", () => {
    const kit = resolve(process.cwd(), "..", "5-skills");
    for (const [id, author] of [["grill-me", "Melvyn Malherbe"], ["show-me", "Melvyn Malherbe"], ["teach", "Matt Pocock"]] as const) {
      const file = readFileSync(resolve(kit, id, "SKILL.md"), "utf8");
      expect(file.startsWith(`---\nname: ${id}\ndescription: `), id).toBe(true);
      expect(file, id).toContain(`${author} (MIT licence`);
      expect(file, id).not.toMatch(/Lumail|Cloudflare|Stripe|Mermaid/);
    }
    expect(existsSync(resolve(kit, "LICENSE"))).toBe(true);
    expect(readFileSync(resolve(kit, "LICENSE"), "utf8")).toMatch(/Copyright \(c\) 2026 Melvyn Malherbe[^]*Copyright \(c\) 2026 Matt Pocock/);
  });

  it("gives Firecrawl and Scrapling one job each, and names the other as the way out", () => {
    const firecrawl = CATALOG.find((i) => i.id === "firecrawl");
    const scrapling = CATALOG.find((i) => i.id === "scrapling");
    expect(firecrawl?.origin).toBe("maker");
    expect(firecrawl?.by).toBe("Firecrawl");
    expect(firecrawl?.category).toBe("research");
    expect(firecrawl?.setup).toEqual([{ by: "claude", run: "claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp" }]);
    expect(firecrawl?.forClaude).toMatch(/daily limit/);
    expect(firecrawl?.forClaude).toMatch(/Scrapling/);
    expect(scrapling?.forClaude).toMatch(/Firecrawl/);
    expect(scrapling?.origin).toBe("community");
  });

  it("sets Node.js up from its official source, and Playwright on top of it", () => {
    const node = CATALOG.find((i) => i.id === "node");
    const playwright = CATALOG.find((i) => i.id === "playwright");
    const runsOf = (item: CatalogItem | undefined, os: string) =>
      (item?.setup ?? []).flatMap((s) => (s.by === "claude" && (s.os === undefined || s.os === os) ? [s.run] : []));
    expect(node?.by).toBe("OpenJS Foundation");
    expect(playwright?.by).toBe("Microsoft");
    expect(runsOf(node, "windows")).toEqual(["winget install --id OpenJS.NodeJS.LTS -e --source winget"]);
    expect(runsOf(node, "mac").join(" ")).toMatch(/https:\/\/nodejs\.org\/dist\/index\.tab/);
    expect(runsOf(node, "mac").join(" ")).toMatch(/open \/tmp\/node\.pkg$/);
    expect(node?.note).toMatch(/node --version/);
    for (const os of ["mac", "windows"]) {
      const runs = runsOf(playwright, os);
      expect(runs.slice(0, -1), os).toEqual(runsOf(node, os));
      expect(runs.at(-1), os).toMatch(/^claude mcp add playwright -- npx -y @playwright\/mcp@latest/);
      expect(runs.join(" "), os).not.toMatch(/cmd \/c/);
    }
    expect(runsOf(playwright, "windows").at(-1)).toBe("claude mcp add playwright -- npx -y @playwright/mcp@latest --browser msedge");
    expect(playwright?.note).toMatch(/Node\.js 20 or newer/);
    expect(playwright?.forClaude).toMatch(/none of my logins/);
    for (const a of ARCHETYPES) expect(a.picks, a.id).not.toContain("playwright");
    expect(ARCHETYPES.find((a) => a.id === "builder")?.suggests).toContain("playwright");
  });

  it("never ticks Canva or Zapier for the person: they need an account nobody asked about", () => {
    for (const a of ARCHETYPES) for (const id of ["canva", "zapier"]) expect(a.picks, a.id).not.toContain(id);
    for (const id of ["canva", "zapier"]) expect(CATALOG.some((i) => i.id === id), id).toBe(true);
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

  it("rejects a suggestion that is unknown, or already included", () => {
    const [first] = ARCHETYPES;
    if (!first) throw new Error("no archetypes");
    expect(() => validateArchetypes([{ ...first, suggests: ["wordpress"] }], CATALOG)).toThrow(/unknown suggestion wordpress/);
    expect(() => validateArchetypes([{ ...first, suggests: ["documents"] }], CATALOG)).toThrow(/documents is already included/);
    expect(() => validateArchetypes([{ ...first, suggests: ["status-bar"] }], CATALOG)).toThrow(/status-bar is already included/);
  });
});
