import { KIT_SKILLS } from "./catalogSkills";

/**
 * Today's version of each Startite skill (5-skills/<id>/SKILL.md, "metadata: version").
 * A skill is one file copied on the person's computer: it never changes by itself. /lvlup and the update prompt compare
 * their copy with this list, say what is new, and replace it only after a yes. A copy without a version is a 1.0.
 *
 * To publish a new version: change the skill, raise the number in both places, write what changed in a few plain words,
 * and put the new fingerprint (the test gives it). The test fails when a skill changes and its number does not.
 */
export interface SkillVersion {
  readonly id: string;
  readonly version: string;
  /** What the person gains since the version before, in a few words. null for the first one. */
  readonly changed: string | null;
  /** First 12 characters of the file's SHA-256, with \n line ends. */
  readonly sha: string;
}

export const SKILL_VERSIONS: readonly SkillVersion[] = [
  { id: "grill-me", version: "1.0", changed: null, sha: "0a7a04c57761" },
  { id: "show-me", version: "1.0", changed: null, sha: "84aceb3e23db" },
  { id: "teach", version: "1.0", changed: null, sha: "12b6f8ef6cf9" },
  { id: "lvlup", version: "1.0", changed: null, sha: "8a23df484edd" },
];

/** "grill-me 1.0, teach 1.1 (shorter lessons)" */
export function versionList(versions: readonly SkillVersion[] = SKILL_VERSIONS): string {
  return versions.map((v) => `${v.id} ${v.version}${v.changed ? ` (${v.changed})` : ""}`).join(", ");
}

/** How Claude replaces one copy: the new file is read first, the old one is kept, and nothing the person wrote is lost. */
export const SKILL_UPDATE_STEPS =
  `download the new one with curl (curl.exe on Windows) -fsSL --create-dirs -o _trash/<skill>-new.md ${KIT_SKILLS}/teach/SKILL.md (that is the address for teach: put the skill's own name in its place) and read it. If my copy holds something I seem to have added myself, show it to me and ask whether to carry it over. Then move my copy to _trash/<skill>-<its version>.md, put the new one in its place (.claude/skills/<skill>/SKILL.md), check the file is there, and tell me in one line what changed. If Claude Code shows a box about the .claude folder, I choose Yes.`;
