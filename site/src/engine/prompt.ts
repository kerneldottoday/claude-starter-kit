import { missionsFor } from "./archetypes";
import { buildClaudeMd, LANGUAGE_NAMES } from "./claudeMd";
import { returnCommand, startCommand } from "./install";
import { normalizePicks } from "./selection";
import { buildStartHere } from "./startHere";
import { modeLines, toolBlocks } from "./promptParts";
import { INTERVIEW } from "./text";
import type { Archetype, CatalogItem, Profile } from "./types";
import { buildUpdatePrompt } from "./updatePrompt";

function structureLines(profile: Profile): readonly string[] {
  const base = "  CLAUDE.md, START-HERE.txt, memory/me.md, memory/INDEX.md, memory/my-roadmap.md, projects/, inbox/, _trash/";
  return profile.caution === "careful"
    ? [`${base}, .claude/settings.json`, 'Write .claude/settings.json with exactly: { "permissions": { "defaultMode": "manual" } }']
    : [base];
}

function startHereIntro(profile: Profile): string {
  return profile.language === "en"
    ? "Write START-HERE.txt with exactly this content:"
    : `Write START-HERE.txt with this content, translated into ${LANGUAGE_NAMES[profile.language]}. Keep the commands, the whole /statusline line and the words save, RESUME, /clear, CHECKUP, LEVEL UP and /lvlup as they are:`;
}

/**
 * Field test 13/12: Claude was started in the whole user folder (claude typed alone), and a ChatGPT
 * profile pasted before the prompt went into Claude Code's automatic memory. Both are caught here.
 */
function placeLines(profile: Profile): readonly string[] {
  return [
    `FIRST — Check where we are. If the current folder is not named Claude, stop: tell me to type exit, then paste ${startCommand(profile.os)} and paste this prompt again. Create nothing before that.`,
    "If I pasted something before this message (a profile from ChatGPT, for example), don't save it anywhere, not even in your automatic memory: keep it for STEP 2.",
    "",
  ];
}

/**
 * The single prompt pasted into Claude Code. Same profile = same text.
 * Order matters: the person's own things come first and get saved (steps 1 to 4),
 * the outside tools come last (step 5), so a tool that fails never costs the rest.
 */
export function buildPrompt(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): string {
  if (profile.situation === "update") return buildUpdatePrompt(profile, catalog, archetypes);
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const normalized: Profile = { ...profile, picks };
  const picked = catalog.filter((i) => picks.includes(i.id));
  const early = toolBlocks(picked.filter((i) => i.early === true), profile);
  const late = toolBlocks(picked.filter((i) => i.early !== true), profile);
  const missions = missionsFor(profile.archetypes, archetypes).map((m, n) => `  ${n + 1}. ${m}`);
  return [
    "Hi Claude. I'm a beginner and I set this up with Startite. Please build my personal workspace in the current folder, step by step.",
    `Talk to me in ${LANGUAGE_NAMES[profile.language]}. Before each step, tell me in one line what you're about to do. When you run a command, tell me in one plain line what it does, and don't show me the command itself unless I ask.`,
    "Follow these steps exactly, don't improvise. If a step fails, explain it simply and suggest a fix.",
    "",
    ...placeLines(profile),
    ...modeLines(profile),
    "STEP 1 — Create this structure. Everything you create goes in this folder; the only exceptions are the tools of STEP 5, and you tell me each time:",
    ...structureLines(profile),
    "Write CLAUDE.md with exactly this content:",
    "---",
    buildClaudeMd(normalized, catalog, archetypes, true),
    "---",
    startHereIntro(profile),
    "---",
    buildStartHere(profile.os),
    "---",
    "",
    "STEP 2 — Get to know me:",
    ...early,
    `- Then ${INTERVIEW.rounds} rounds of ${INTERVIEW.perRound} short questions, numbered, each with a suggested answer in brackets so I can just say "ok". Don't ask what CLAUDE.md or memory/me.md already says. Then update memory/me.md.`,
    "",
    "STEP 3 — Write memory/my-roadmap.md with my 3 first missions. For each: what I'll get, why it's useful to me, and the exact sentence I can type to start it:",
    ...missions,
    "",
    'STEP 4 — In memory/INDEX.md, add a first project called "home-base" (keyword: RESUME HOME-BASE). Explain "save" and "RESUME" in 3 short sentences, then do my first "save" together. In memory/home-base.md, list what is already set up as "done" and each tool of STEP 5 as "to do". Tell me that from now on nothing is lost: if anything goes wrong, I close Claude, open it again in this folder and type RESUME HOME-BASE.',
    "",
    'STEP 5 — Set up my tools, one at a time, in this order. After each one, tell me in one line what it lets me do, and note it in memory/home-base.md as "done" or "to do later". If I say "later", or a tool fails twice, note it and move on:',
    ...late,
    "When STEP 5 is over, remove from CLAUDE.md the line of any tool that is not set up and the \"Setup not finished\" line, and tell me which ones are left for later.",
    "",
    `Finish by showing me the folder tree you created, the line I paste to come back another day (${returnCommand(profile.os)}, then RESUME HOME-BASE; it is also in START-HERE.txt), and which mission you recommend I start with, and why.`,
  ].join("\n");
}
