import { CATALOG } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { applyArchetype, initialPicks, normalizePicks, togglePick } from "../selection";

const lockedIds = CATALOG.filter((i) => i.locked).map((i) => i.id);
const firstFree = CATALOG.find((i) => !i.locked && i.os.length === 2);
if (!firstFree) throw new Error("fixture: need a free cross-platform item");

describe("initialPicks", () => {
  it("contains exactly the locked essentials", () => {
    expect(initialPicks(CATALOG)).toEqual(lockedIds);
  });
});

describe("togglePick", () => {
  it("adds then removes a free item without mutating the input", () => {
    const start = initialPicks(CATALOG);
    const added = togglePick(CATALOG, start, firstFree.id);
    expect(added).toContain(firstFree.id);
    expect(start).not.toContain(firstFree.id);
    expect(togglePick(CATALOG, added, firstFree.id)).toEqual(start);
  });

  it("ignores attempts to untick a locked item", () => {
    const start = initialPicks(CATALOG);
    const lockedId = lockedIds[0];
    if (!lockedId) throw new Error("fixture: no locked item");
    expect(togglePick(CATALOG, start, lockedId)).toEqual(start);
  });

  it("throws on an unknown id", () => {
    expect(() => togglePick(CATALOG, [], "ghost")).toThrow(/unknown item: ghost/);
  });
});

describe("applyArchetype", () => {
  it.each(ARCHETYPES.map((a) => [a.id, a] as const))("%s = essentials + its picks", (id, archetype) => {
    const picks = applyArchetype(CATALOG, ARCHETYPES, id);
    for (const l of lockedIds) expect(picks).toContain(l);
    for (const p of archetype.picks) expect(picks).toContain(p);
    expect(picks.length).toBe(lockedIds.length + archetype.picks.length);
  });

  it("throws on an unknown archetype", () => {
    expect(() => applyArchetype(CATALOG, ARCHETYPES, "wizard" as never)).toThrow(/unknown archetype/);
  });
});

describe("normalizePicks", () => {
  it("dedupes, adds essentials and sorts in catalog order", () => {
    const reversed = [...CATALOG].reverse().map((i) => i.id);
    const out = normalizePicks(CATALOG, [...reversed, ...reversed], "mac");
    const expected = CATALOG.filter((i) => i.os.includes("mac")).map((i) => i.id);
    expect(out).toEqual(expected);
  });

  it("drops items not available on the chosen OS", () => {
    const macOnly = CATALOG.find((i) => !i.os.includes("windows"));
    if (!macOnly) return; // nothing OS-specific in the catalog yet
    expect(normalizePicks(CATALOG, [macOnly.id], "windows")).not.toContain(macOnly.id);
  });

  it("throws on an unknown id", () => {
    expect(() => normalizePicks(CATALOG, ["ghost"], "mac")).toThrow(/unknown item: ghost/);
  });
});
