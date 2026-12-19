import { applyArchetype, initialPicks } from "../selection";
import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { PACKS } from "../catalogSkills";
import type { ArchetypeId, CatalogItem } from "../types";
import { CLAUDE_ALONE, HOUSE_RULES, LONG_CHAT, PACK_STARTUP, shortTokens, speech, STARTUP, weigh } from "../weight";

const ALL = CATALOG.map((i) => i.id);
const profile = (id: ArchetypeId) => weigh(CATALOG, applyArchetype(CATALOG, ARCHETYPES, id));

/**
 * Each profile measured as a whole on 15/12/2026 (Claude Code 2.1.347, Sonnet, Windows), minus Claude Code alone:
 * `claude -p /context --setting-sources project --strict-mcp-config --mcp-config <its servers> --plugin-dir <its skills>`
 * with its CLAUDE.md. On 19/12/2026 Zapier left the Automator, and Canva the Marketer and the Creator: their measured
 * weight was taken off these three, not measured again as a whole. When a profile or a tool changes, measure again and change both tables.
 */
const MEASURED: Readonly<Record<ArchetypeId, number>> = {
  writer: 4400,
  organizer: 5700,
  builder: 2800,
  analyst: 3300,
  automator: 5200,
  marketer: 4500,
  creator: 2500,
  student: 4300,
};

describe("weigh", () => {
  it("has a measured weight for every tool that is not an essential, and for nothing else", () => {
    const expected = CATALOG.filter((i) => !i.locked && i.pack === undefined).map((i) => i.id);
    expect(Object.keys(STARTUP).sort()).toEqual([...expected].sort());
    expect(Object.keys(PACK_STARTUP)).toEqual(PACKS.map((p) => p.id));
  });

  it.each(Object.entries(MEASURED))("adds the parts of %s up to what was measured, within 200 tokens", (id, tokens) => {
    expect(Math.abs(profile(id as ArchetypeId).total - tokens)).toBeLessThanOrEqual(200);
  });

  it("is only the house rules when nothing is ticked", () => {
    expect(weigh(CATALOG, initialPicks(CATALOG))).toEqual({ total: HOUSE_RULES, parts: [], level: "light" });
  });

  it("counts a pack once, however many of its skills are ticked", () => {
    const one = weigh(CATALOG, ["posters"]).total;
    const all = weigh(CATALOG, ["posters", "web-design", "long-docs", "skill-maker"]);
    expect(all.total - one).toBeLessThan(300);
    expect(all.parts).toHaveLength(1);
  });

  it("puts the heaviest tool first, and goes up when a tool is added", () => {
    const before = weigh(CATALOG, ["gmail"]);
    const after = weigh(CATALOG, ["gmail", "marketing"]);
    expect(after.parts[0]?.id).toBe("marketing");
    expect(after.total).toBeGreaterThan(before.total + 6000);
  });

  it("calls every single profile light, three heavy tools fair or more, and everything heavy", () => {
    for (const a of ARCHETYPES) expect(profile(a.id).level, a.id).toBe("light");
    expect(weigh(CATALOG, ["marketing"]).level).toBe("fair");
    expect(weigh(CATALOG, ["marketing", "firecrawl", "notion"]).level).toBe("heavy");
    expect(weigh(CATALOG, ALL).level).toBe("heavy");
  });

  it("stays small next to a long chat, as the page says", () => {
    expect(weigh(CATALOG, ALL).total + CLAUDE_ALONE).toBeLessThan(LONG_CHAT / 4);
  });

  it("refuses a tool nobody weighed", () => {
    const ghost = { ...CATALOG.find((i) => i.id === "gmail"), id: "ghost" } as CatalogItem;
    expect(() => weigh([ghost], ["ghost"])).toThrow(/ghost: no measured weight/);
  });
});

describe("speech", () => {
  it("reassures when it is light, names the heaviest tool when it is not", () => {
    expect(speech(profile("builder"))).toMatch(/light\. Long chats cost far more than tools\.$/);
    expect(speech(weigh(CATALOG, ["marketing"]))).toMatch(/The heaviest is Marketing skills/);
    expect(speech(weigh(CATALOG, ALL))).toMatch(/a lot to carry/);
  });

  it("never turns tokens into a share of the person's plan: nobody publishes that figure", () => {
    for (const a of ARCHETYPES) expect(speech(profile(a.id))).not.toMatch(/%|your plan/);
  });
});

describe("shortTokens", () => {
  it("writes short figures", () => {
    expect([100, 900, 1000, 4200, 22_500, 400_000].map(shortTokens)).toEqual(["100", "900", "1k", "4.2k", "22.5k", "400k"]);
  });
});
