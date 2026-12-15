import { readFileSync } from "node:fs";
import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildClaudeMd } from "../claudeMd";
import { applyArchetype } from "../selection";
import { buildStartHere } from "../startHere";
import type { Profile } from "../types";
import { buildLevelUpList, LEVEL_UP_HEAD, LEVEL_UP_LIST_URL } from "../levelUp";

const profile: Profile = {
  os: "windows", plan: "pro", language: "en", level: "new", caution: "careful", situation: "fresh",
  archetypes: ["writer"], picks: applyArchetype(CATALOG, ARCHETYPES, "writer"), name: null,
};
const list = buildLevelUpList(CATALOG);

describe("LEVEL UP, the word for later", () => {
  it("is in the house rules, with the consent, and never as UPGRADE (Claude Code's /upgrade is about paying)", () => {
    const rules = buildClaudeMd(profile, CATALOG, ARCHETYPES);
    expect(rules).toContain(LEVEL_UP_LIST_URL);
    expect(rules).toMatch(/"LEVEL UP" →.*nothing is installed before my yes/);
    expect(rules).not.toMatch(/upgrade/i);
    expect(rules).toMatch(/"save" →.*Type LEVEL UP, I have an idea for you/);
    expect(buildStartHere("mac")).toMatch(/- LEVEL UP:/);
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
    const shorts = list.split("\n").filter((l) => l.startsWith("- **"));
    expect(shorts).toHaveLength(offered.length);
    offered.forEach((i, n) => expect(shorts[n]).toContain(`- **${i.name}**: ${i.blurb}. (`));
    for (const s of shorts) expect(s).toMatch(/(tokens|almost nothing)/);
    const entries = list.split("\n### ").slice(1);
    expect(entries.map((e) => e.split("\n")[0])).toEqual(offered.map((i) => i.name));
    for (const e of entries) expect(e).toMatch(/- Steps:\n  - .+[^]*- Line for "My tools": .+/);
  });

  it("holds the method and the short list in the lines Claude reads first", () => {
    const head = list.split("\n").slice(0, LEVEL_UP_HEAD);
    expect(head).toContain("## Setting them up");
    expect(head.join("\n").length).toBeLessThan(10_000);
  });

  it("uses the download command of the person's computer", () => {
    expect(buildClaudeMd(profile, CATALOG, ARCHETYPES)).toContain("run curl.exe -fsSL -o memory/startite-list.md");
    expect(buildClaudeMd({ ...profile, os: "mac" }, CATALOG, ARCHETYPES)).toContain("run curl -fsSL -o memory/startite-list.md");
  });

  it("says who made a community tool before the person answers, and never claims they ticked it", () => {
    for (const i of CATALOG.filter((c) => c.origin === "community")) expect(list).toContain(`a community tool by ${i.by}, not by Anthropic`);
    expect(list).not.toMatch(/ticked/);
  });
});
