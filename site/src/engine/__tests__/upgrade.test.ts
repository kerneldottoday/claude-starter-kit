import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildClaudeMd } from "../claudeMd";
import { applyArchetype } from "../selection";
import { buildStartHere } from "../startHere";
import type { Profile } from "../types";
import { buildUpgradeList, UPGRADE_HEAD, UPGRADE_LIST_URL } from "../upgrade";

const profile: Profile = {
  os: "windows", plan: "pro", language: "en", level: "new", caution: "careful", situation: "fresh",
  archetypes: ["writer"], picks: applyArchetype(CATALOG, ARCHETYPES, "writer"), name: null,
};
const list = buildUpgradeList(CATALOG);

describe("UPGRADE, the word for later", () => {
  it("is in the house rules, with the consent, and told apart from Claude Code's /upgrade", () => {
    const rules = buildClaudeMd(profile, CATALOG, ARCHETYPES);
    expect(rules).toContain(UPGRADE_LIST_URL);
    expect(rules).toMatch(/"UPGRADE" →.*nothing is installed before my yes.*\/upgrade command/);
    expect(rules).toMatch(/"save" →.*Type UPGRADE, I have an idea for you/);
    expect(buildStartHere("mac")).toMatch(/- UPGRADE:/);
  });

  it("ships the list the rule downloads, the same as the catalog", async () => {
    await expect(list).toMatchFileSnapshot("../../../../5-skills/UPGRADE.md");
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
    const head = list.split("\n").slice(0, UPGRADE_HEAD);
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
