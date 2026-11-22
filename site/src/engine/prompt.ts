import { GENERIC_MISSIONS } from "./archetypes";
import { buildClaudeMd, LANGUAGE_NAMES } from "./claudeMd";
import { normalizePicks } from "./selection";
import type { Archetype, CatalogItem, Os, Profile, SetupStep } from "./types";

const WHERE: Readonly<Record<"claude" | "browser" | "terminal", string>> = {
  claude: "in Claude",
  browser: "in my web browser",
  terminal: "in a new terminal window",
};

function stepLine(step: SetupStep): string {
  return step.by === "claude"
    ? `   - Run this command yourself (ask me first): ${step.run}`
    : `   - Ask me to do this ${WHERE[step.where]}, then wait until I say "done": ${step.action}`;
}

function toolBlock(item: CatalogItem, os: Os): string | null {
  const steps = item.setup.filter((s) => s.os === undefined || s.os === os);
  if (steps.length === 0) return null;
  const header = `- ${item.name}: ${item.blurb}.${item.needsAccount ? ` Needs an account: ${item.needsAccount}.` : ""}`;
  const warning =
    item.verifiedAt === null
      ? [`   - Not verified by Promptite yet: check the official docs first (${item.source}) and tell me if a step changed.`]
      : [];
  return [header, ...warning, ...steps.map(stepLine)].join("\n");
}

function missionsFor(profile: Profile, archetypes: readonly Archetype[]): readonly string[] {
  return archetypes.find((a) => a.id === profile.archetype)?.missions ?? GENERIC_MISSIONS;
}

/** The single prompt pasted into Claude Code. Same profile = same text. */
export function buildPrompt(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): string {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const normalized: Profile = { ...profile, picks };
  const blocks = catalog
    .filter((i) => picks.includes(i.id))
    .map((i) => toolBlock(i, profile.os))
    .filter((b): b is string => b !== null);
  const missions = missionsFor(profile, archetypes).map((m, n) => `  ${n + 1}. ${m}`);
  return [
    "Hi Claude. I'm a beginner and I set this up with Promptite. Please build my personal workspace in the current folder, step by step.",
    `Talk to me in ${LANGUAGE_NAMES[profile.language]}. Before each step, tell me in one line what you're about to do. Ask before creating files.`,
    "Follow these steps exactly, don't improvise. If a step fails, explain it simply and suggest a fix.",
    "",
    "STEP 1 — Create this structure (don't touch anything outside this folder):",
    "  CLAUDE.md, memory/me.md, memory/INDEX.md, memory/my-roadmap.md, projects/, inbox/, _trash/",
    "Write CLAUDE.md with exactly this content:",
    "---",
    buildClaudeMd(normalized, catalog, archetypes),
    "---",
    "",
    "STEP 2 — Set up my tools, one at a time, in this order. After each one, tell me in one line what it lets me do:",
    ...blocks,
    "",
    "STEP 3 — Get to know me: 2 rounds of 3 short questions, numbered, each with a suggested answer in brackets so I can just say \"ok\". Don't ask what CLAUDE.md or memory/me.md already says. Then update memory/me.md.",
    "",
    "STEP 4 — Write memory/my-roadmap.md with my 3 first missions. For each: what I'll get, why it's useful to me, and the exact sentence I can type to start it:",
    ...missions,
    "",
    'STEP 5 — Create memory/INDEX.md with a first project called "home-base" (keyword: RESUME HOME-BASE). Explain "save" and "RESUME" in 3 short sentences, then do my first "save" together.',
    "",
    "Finish by showing me the folder tree you created and which mission you recommend I start with, and why.",
  ].join("\n");
}
