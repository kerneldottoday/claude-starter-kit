import { readFileSync } from "node:fs";
import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildClaudeMd } from "../claudeMd";
import { applyArchetype } from "../selection";
import { buildStartHere } from "../startHere";
import type { Profile } from "../types";
import { LVLUP_SKILL_URL } from "../catalogSkills";
import { buildLevelUpList, LEVEL_UP_HEAD, LEVEL_UP_LIST_URL } from "../levelUp";
import { NEW_PICKS, NEW_PICKS_DAYS, NEW_PICKS_MAX, type NewPick } from "../newPicks";

const profile: Profile = {
  os: "windows", plan: "pro", language: "en", level: "new", caution: "careful", situation: "fresh",
  archetypes: ["writer"], picks: applyArchetype(CATALOG, ARCHETYPES, "writer"), name: null,
};
const list = buildLevelUpList(CATALOG);
const skill = readFileSync(new URL("../../../../5-skills/lvlup/SKILL.md", import.meta.url), "utf8");
const humanizer = CATALOG.find((i) => i.id === "humanizer");
if (!humanizer) throw new Error("fixture missing");
const fresh: readonly NewPick[] = ["One", "Two", "Three"].map((name) => ({ ...humanizer, id: name, name, verifiedAt: "2026-12-16", tokens: 1200 }));

describe("LEVEL UP, the word for later", () => {
  it("is in the house rules, with the consent, and never as UPGRADE (Claude Code's /upgrade is about paying)", () => {
    const rules = buildClaudeMd(profile, CATALOG, ARCHETYPES);
    expect(rules).toContain(LEVEL_UP_LIST_URL);
    expect(rules).toMatch(/"LEVEL UP" →.*nothing is installed before my yes/);
    expect(rules).not.toMatch(/upgrade/i);
    expect(rules).toMatch(/"save" →.*Type LEVEL UP, I have an idea for you/);
    expect(buildStartHere("mac")).toMatch(/- \/lvlup \(or LEVEL UP\):/);
  });

  it("ships the list the rule downloads, the same as the catalog", async () => {
    await expect(list).toMatchFileSnapshot("../../../../5-skills/LEVEL-UP.md");
  });

  it("keeps the list's first address alive for the rules already copied", () => {
    const old = readFileSync(new URL("../../../../5-skills/UPGRADE.md", import.meta.url), "utf8");
    expect(old).toContain(LEVEL_UP_LIST_URL);
    expect(old).toContain(`first ${LEVEL_UP_HEAD} lines`);
  });

  it("offers every tool that can be added, once, with its maker, its weight and a way to set it up", () => {
    const offered = CATALOG.filter((i) => !i.locked && (i.setup.length > 0 || i.connector || i.pack));
    const shorts = list.split("\n").slice(0, LEVEL_UP_HEAD).filter((l) => l.startsWith("- **"));
    expect(shorts).toHaveLength(offered.length);
    offered.forEach((i, n) => expect(shorts[n]).toContain(`- **${i.name}**: ${i.blurb}. (`));
    for (const s of shorts) expect(s).toMatch(/(tokens|almost nothing)/);
    const entries = (list.split("\n## Updating a Startite skill\n")[0] ?? "").split("\n### ").slice(1);
    expect(entries.map((e) => e.split("\n")[0])).toEqual(offered.map((i) => i.name));
    for (const e of entries) expect(e).toMatch(/- Steps:\n  - .+[^]*- Line for "My tools": .+/);
  });

  it("holds the method and the short list in the lines Claude reads first", () => {
    const head = list.split("\n").slice(0, LEVEL_UP_HEAD);
    expect(head).toContain("## Setting them up");
    expect(head.join("\n").length).toBeLessThan(13_000);
  });

  it("still fits when the New & checked shelf is full", () => {
    expect(fresh).toHaveLength(NEW_PICKS_MAX);
    const head = buildLevelUpList(CATALOG, fresh).split("\n").slice(0, LEVEL_UP_HEAD);
    expect(head).toContain("## Setting them up");
    expect(head).toContain(`- NEW **One**: ${humanizer.blurb}. (checked on 2026-12-16 · a community tool by blader, not by Anthropic · no account · 1.2k tokens)`);
    expect(buildLevelUpList(CATALOG, fresh)).toMatch(/### Three\n/);
    expect(head.join("\n")).toContain(`checked more than ${NEW_PICKS_DAYS} days ago`);
  });

  it("keeps the New & checked shelf small, dated and apart from the catalog", () => {
    expect(NEW_PICKS.length).toBeLessThanOrEqual(NEW_PICKS_MAX);
    for (const n of NEW_PICKS) {
      expect(n.verifiedAt, n.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(CATALOG.some((i) => i.id === n.id), n.id).toBe(false);
    }
  });

  it("finds the level from the notes, shows the check, and keeps the notes on the computer", () => {
    const head = list.split("\n").slice(0, LEVEL_UP_HEAD).join("\n");
    for (const level of ["1 · Starting", "2 · Regular", "3 · On your own"]) expect(head).toContain(`**${level}**`);
    for (const row of ["YOUR LEVEL", "You do", "You use", "Asleep", "UPDATE", "NEXT"]) expect(head).toMatch(new RegExp(`^${row} `, "m"));
    expect(head).toContain("never search the web with them");
    expect(skill).toContain("Their notes stay here");
  });

  it("keeps the way out for the end: out of the lines read first, with its four doors", () => {
    const at = list.indexOf("\n## The way out\n");
    expect(at).toBeGreaterThan(list.indexOf("\n## Setting them up\n"));
    for (const door of ["Choose", "Make", "Learn", "Tidy"]) expect(list.slice(at)).toContain(`- **${door}:**`);
    expect(list.slice(at)).toContain("Startite has not checked what is there");
  });

  it("uses the download command of the person's computer", () => {
    expect(buildClaudeMd(profile, CATALOG, ARCHETYPES)).toContain("run curl.exe -fsSL -o memory/startite-list.md");
    expect(buildClaudeMd({ ...profile, os: "mac" }, CATALOG, ARCHETYPES)).toContain("run curl -fsSL -o memory/startite-list.md");
  });

  it("says who made a community tool before the person answers, and never claims they ticked it", () => {
    for (const i of CATALOG.filter((c) => c.origin === "community")) expect(list).toContain(`a community tool by ${i.by}, not by Anthropic`);
    expect(list).not.toMatch(/ticked/);
  });

  it("has a command, /lvlup, always included: it downloads the same list and only the person can start it", () => {
    const item = CATALOG.find((i) => i.id === "lvlup");
    expect(item?.locked).toBe(true);
    expect(JSON.stringify(item?.setup)).toContain(LVLUP_SKILL_URL);
    expect(skill).toMatch(/^---\nname: lvlup\n/);
    expect(skill).toContain("disable-model-invocation: true");
    expect(skill).toContain(LEVEL_UP_LIST_URL);
    expect(skill).toContain(`first ${LEVEL_UP_HEAD} lines`);
    expect(list).toContain(LVLUP_SKILL_URL);
    expect(list).not.toContain("**Level up (/lvlup)**");
  });
});
