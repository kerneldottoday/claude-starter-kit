import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { ARCHETYPES } from "../archetypes";
import { CATALOG } from "../catalog";
import { buildLevelUpList, LEVEL_UP_HEAD } from "../levelUp";
import { buildPrompt } from "../prompt";
import { SKILL_VERSIONS, versionList, type SkillVersion } from "../skillVersions";

const DIR = new URL("../../../../5-skills/", import.meta.url);
const read = (id: string): string => readFileSync(new URL(`${id}/SKILL.md`, DIR), "utf8").replace(/\r\n/g, "\n");
const newer: readonly SkillVersion[] = SKILL_VERSIONS.map((v) => (v.id === "teach" ? { ...v, version: "1.1", changed: "shorter lessons" } : v));

describe("versions of the Startite skills", () => {
  it("lists every skill of the kit, once", () => {
    const folders = readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
    expect(SKILL_VERSIONS.map((v) => v.id).sort()).toEqual(folders.sort());
  });

  it.each(SKILL_VERSIONS)("$id: a change in the file needs a new version, or nobody hears about it", ({ id, version, sha }) => {
    expect(read(id)).toContain(`\nmetadata:\n  version: "${version}"\n---\n`);
    const now = createHash("sha256").update(read(id)).digest("hex").slice(0, 12);
    expect(now, `${id} changed: raise its version in SKILL.md and skillVersions.ts, say what changed, then set sha`).toBe(sha);
  });

  it("says what changed from the second version on", () => {
    for (const v of SKILL_VERSIONS) expect(v.changed === null, v.id).toBe(v.version === "1.0");
    expect(versionList(newer)).toContain("teach 1.1 (shorter lessons)");
  });

  it("reaches people through /lvlup, in the lines read first, and asks before replacing a file", () => {
    const list = buildLevelUpList(CATALOG, undefined, newer);
    expect(list.split("\n").slice(0, LEVEL_UP_HEAD).join("\n")).toContain("teach 1.1 (shorter lessons)");
    expect(list).toMatch(/## Updating a Startite skill\n\nOne skill at a time, only after my yes: .*_trash\//);
  });

  it("reaches people through the update prompt too, never through the first-day one", () => {
    const base = { os: "mac", plan: "pro", language: "en", level: "new", caution: "careful", archetypes: [], picks: [], name: null } as const;
    expect(buildPrompt({ ...base, situation: "update" }, CATALOG, ARCHETYPES)).toContain(`today's versions: ${versionList()}`);
    expect(buildPrompt({ ...base, situation: "fresh" }, CATALOG, ARCHETYPES)).not.toContain("today's versions");
  });
});
