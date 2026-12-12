import { ARCHETYPES, GENERIC_MISSIONS, MAX_ARCHETYPES, chosenArchetypes, missionsFor } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildPrompt } from "../prompt";
import { handPicked, initialPicks, toggleArchetype, toggleByHand, type Choice } from "../selection";
import { decodeShare, encodeShare } from "../share";
import { planSummary } from "../summary";
import type { ArchetypeId, Profile, Shareable } from "../types";

const EMPTY: Choice = { archetypes: [], picks: initialPicks(CATALOG), byHand: [] };
const light = (choice: Choice, ...ids: readonly ArchetypeId[]): Choice =>
  ids.reduce((c, id) => toggleArchetype(CATALOG, ARCHETYPES, c, id), choice);
const picksOf = (id: ArchetypeId): readonly string[] => ARCHETYPES.find((a) => a.id === id)?.picks ?? [];

const SETUP: Shareable = {
  os: "mac",
  plan: "pro",
  language: "en",
  level: "new",
  caution: "careful",
  situation: "fresh",
  archetypes: [],
  picks: initialPicks(CATALOG),
};

describe("toggleArchetype", () => {
  it("adds the boxes of a second profile to the ones of the first", () => {
    const both = light(EMPTY, "marketer", "creator");
    expect(both.archetypes).toEqual(["marketer", "creator"]);
    for (const id of [...picksOf("marketer"), ...picksOf("creator")]) expect(both.picks).toContain(id);
    for (const id of initialPicks(CATALOG)) expect(both.picks).toContain(id);
  });

  it("keeps the boxes in catalog order, without doubles", () => {
    const both = light(EMPTY, "creator", "marketer");
    const order = CATALOG.map((i) => i.id).filter((id) => both.picks.includes(id));
    expect(both.picks).toEqual(order);
    expect(new Set(both.picks).size).toBe(both.picks.length);
  });

  it("turning a profile off takes its boxes away, except the ones another lit profile asks for", () => {
    const one = light(light(EMPTY, "marketer", "creator"), "creator");
    expect(one.archetypes).toEqual(["marketer"]);
    expect(one.picks).not.toContain("posters");
    for (const shared of ["web-design", "canva"]) expect(one.picks).toContain(shared);
    expect(one.picks).toEqual(light(EMPTY, "marketer").picks);
  });

  it("never takes away a box ticked by hand, even when a profile that also asks for it is turned off", () => {
    const byHand = toggleByHand(CATALOG, EMPTY, "posters");
    const back = light(light(byHand, "creator"), "creator");
    expect(back.archetypes).toEqual([]);
    expect(back.picks).toContain("posters");
    expect(back.picks).not.toContain("canva");
  });

  it("forgets a box unticked by hand", () => {
    const off = toggleByHand(CATALOG, toggleByHand(CATALOG, EMPTY, "posters"), "posters");
    expect(off.byHand).toEqual([]);
    expect(off.picks).toEqual(EMPTY.picks);
  });

  it("refuses a fourth profile and changes nothing", () => {
    const three = light(EMPTY, "writer", "organizer", "builder");
    expect(three.archetypes).toHaveLength(MAX_ARCHETYPES);
    expect(light(three, "analyst")).toBe(three);
  });

  it("still turns one of the three off", () => {
    const three = light(EMPTY, "writer", "organizer", "builder");
    expect(light(three, "organizer").archetypes).toEqual(["writer", "builder"]);
  });

  it("back to no profile and no hand-ticked box = the essentials only", () => {
    expect(light(light(EMPTY, "analyst", "student"), "analyst", "student").picks).toEqual(EMPTY.picks);
  });

  it("does not change the choice it was given", () => {
    const before = JSON.stringify(EMPTY);
    light(EMPTY, "marketer");
    expect(JSON.stringify(EMPTY)).toBe(before);
  });

  it("throws on an unknown profile", () => {
    expect(() => toggleArchetype(CATALOG, ARCHETYPES, EMPTY, "wizard" as never)).toThrow(/unknown archetype/);
  });
});

describe("handPicked", () => {
  it("finds the boxes of a link that no lit profile explains", () => {
    const picks = [...light(EMPTY, "student").picks, "marketing", "gmail"];
    expect(handPicked(CATALOG, ARCHETYPES, ["student"], picks)).toEqual(["marketing", "gmail"]);
  });

  it("is empty when the profiles explain everything", () => {
    expect(handPicked(CATALOG, ARCHETYPES, ["student"], light(EMPTY, "student").picks)).toEqual([]);
  });
});

describe("missionsFor", () => {
  const first = (id: ArchetypeId): string => ARCHETYPES.find((a) => a.id === id)?.missions[0] ?? "";

  it("no profile = the generic missions", () => {
    expect(missionsFor([], ARCHETYPES)).toEqual(GENERIC_MISSIONS);
  });

  it("one profile = its three missions", () => {
    expect(missionsFor(["student"], ARCHETYPES)).toEqual(ARCHETYPES.find((a) => a.id === "student")?.missions);
  });

  it("two profiles = the first mission of each, then the second of the first", () => {
    const marketer = ARCHETYPES.find((a) => a.id === "marketer");
    expect(missionsFor(["marketer", "creator"], ARCHETYPES)).toEqual([first("marketer"), first("creator"), marketer?.missions[1]]);
  });

  it("three profiles = one mission each, in the order chosen", () => {
    expect(missionsFor(["student", "writer", "builder"], ARCHETYPES)).toEqual([first("student"), first("writer"), first("builder")]);
  });

  it("always gives three different missions, for every pair and every trio", () => {
    const ids = ARCHETYPES.map((a) => a.id);
    for (const a of ids) {
      for (const b of ids) {
        for (const c of ids) {
          const missions = missionsFor([a, b, c], ARCHETYPES);
          expect(missions, `${a} ${b} ${c}`).toHaveLength(3);
          expect(new Set(missions).size, `${a} ${b} ${c}`).toBe(3);
        }
      }
    }
  });

  it("ignores doubles and anything past the third profile", () => {
    expect(chosenArchetypes(["writer", "writer", "builder", "analyst", "student"], ARCHETYPES).map((a) => a.id)).toEqual(["writer", "builder", "analyst"]);
  });
});

describe("several profiles in the link", () => {
  it("round-trips the profiles in the order chosen", () => {
    const state: Shareable = { ...SETUP, ...light(EMPTY, "marketer", "creator") };
    const hash = encodeShare(state, CATALOG);
    expect(hash).toContain("profile=marketer.creator");
    const back = decodeShare(hash, CATALOG, ARCHETYPES, SETUP);
    expect(back?.archetypes).toEqual(["marketer", "creator"]);
    expect(back?.picks).toEqual(state.picks);
  });

  it("still reads a link made when only one profile could be chosen", () => {
    expect(decodeShare("#my?os=mac&profile=organizer", CATALOG, ARCHETYPES, SETUP)?.archetypes).toEqual(["organizer"]);
  });

  it("drops unknown names, doubles and a fourth profile: a link never breaks the page", () => {
    const back = decodeShare("#my?profile=writer.ghost.writer.builder.analyst.student", CATALOG, ARCHETYPES, SETUP);
    expect(back?.archetypes).toEqual(["writer", "builder", "analyst"]);
  });

  it("leaves the profile out of the link when none is lit", () => {
    expect(encodeShare(SETUP, CATALOG)).not.toContain("profile=");
    expect(decodeShare("#my?os=mac", CATALOG, ARCHETYPES, SETUP)?.archetypes).toEqual([]);
  });
});

describe("the prompt for two profiles", () => {
  const choice = light(EMPTY, "marketer", "creator");
  const profile: Profile = { ...SETUP, archetypes: choice.archetypes, picks: choice.picks, name: null };
  const prompt = buildPrompt(profile, CATALOG, ARCHETYPES);

  it("writes both profiles in the house rules", () => {
    expect(prompt).toContain("- My profiles: The Marketer and The Creator.");
    expect(prompt).toContain("You have something to promote or sell, and you want people to notice.");
    expect(prompt).toContain("You want posters, visuals and pages that look like you.");
  });

  it("keeps the singular for one profile", () => {
    const one = buildPrompt({ ...profile, archetypes: ["creator"] }, CATALOG, ARCHETYPES);
    expect(one).toContain("- My profile: The Creator.");
    expect(one).not.toContain("My profiles");
  });

  it("gives a mission from each profile, and the tools of both", () => {
    expect(prompt).toContain("  1. My one-page marketing plan: who I talk to, and what I tell them");
    expect(prompt).toContain("  2. My first poster, designed from one sentence");
    expect(prompt).toContain("(for Better-looking websites and Posters & visuals)");
    expect(planSummary(profile, CATALOG, ARCHETYPES)).toContain("Writes your roadmap. Mission 1: My one-page marketing plan: who I talk to, and what I tell them");
  });
});
