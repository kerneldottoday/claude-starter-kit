import { GENERIC_MISSIONS } from "./archetypes";
import { buildClaudeMd, LANGUAGE_NAMES } from "./claudeMd";
import { returnCommand } from "./install";
import { normalizePicks } from "./selection";
import { buildStartHere } from "./startHere";
import { INTERVIEW, listOf } from "./text";
import type { Archetype, CatalogItem, Os, Profile, SetupStep } from "./types";

const WHERE: Readonly<Record<"claude" | "browser" | "terminal" | "screen", string>> = {
  claude: "in Claude",
  browser: "in my web browser",
  terminal: "in a new terminal window",
  screen: "on my screen",
};

/** In Manual mode Claude Code already asks before each command: asking again in the chat would be asking twice. */
function stepLine(step: SetupStep, careful: boolean): string {
  if (step.by === "you") return `   - Ask me to do this ${WHERE[step.where]}, then wait until I say "done": ${step.action}`;
  return `   - Run this command yourself (${careful ? "Claude Code will ask me to allow it" : "ask me first"}): ${step.run}`;
}

function account(item: CatalogItem): string {
  return item.needsAccount ? ` Needs an account: ${item.needsAccount}.` : "";
}

function unverified(item: CatalogItem, subject: string): readonly string[] {
  return item.verifiedAt === null
    ? [`   - ${subject} is not verified by Startite yet: check the official docs first (${item.source}) and tell me if a step changed.`]
    : [];
}

function toolBlock(item: CatalogItem, os: Os, careful: boolean): string | null {
  const steps = item.setup.filter((s) => s.os === undefined || s.os === os);
  if (steps.length === 0) return null;
  return [
    `- ${item.name}: ${item.blurb}.${account(item)}`,
    ...unverified(item, "This one"),
    ...(item.outside ? [`   - Tell me first that this one changes something outside my Claude folder: ${item.outside}.`] : []),
    ...(item.note ? [`   - ${item.note}`] : []),
    ...steps.map((s) => stepLine(s, careful)),
  ].join("\n");
}

/** Every claude.ai connector in one block: one trip to the browser instead of one per app. */
function connectorBlock(items: readonly CatalogItem[]): string {
  const names = items.flatMap((i) => (i.connector ? [i.connector] : []));
  return [
    `- Connectors (${listOf(names)}): one trip to my web browser for all of them. They live in my Claude account, not on my computer.`,
    ...items.map((i) => `   · ${i.connector}: ${i.blurb}.${account(i)}`),
    ...items.flatMap((i) => unverified(i, i.connector ?? i.name)),
    `   - Ask me to do this in my web browser, then wait until I say "done": Go to claude.ai/customize/connectors, add ${listOf(names)}, and log in to each one to allow access.`,
    `   - Then ask me to type /mcp here: ${names.length === 1 ? "it" : "they"} should be listed, marked as coming from claude.ai. If one is missing, I close Claude, open it again in this folder and type RESUME HOME-BASE: we carry on from there.`,
  ].join("\n");
}

/** Tool blocks in catalog order. The connectors share one block, placed where the first of them stands. */
function toolBlocks(items: readonly CatalogItem[], profile: Profile): readonly string[] {
  const connectors = items.filter((i) => i.connector !== undefined);
  return items.flatMap((i) => {
    if (i.connector !== undefined) return i === connectors[0] ? [connectorBlock(connectors)] : [];
    const block = toolBlock(i, profile.os, profile.caution === "careful");
    return block === null ? [] : [block];
  });
}

/**
 * Claude Code starts in auto mode since v2.1.283. From auto, the first Shift+Tab gives Manual
 * (code.claude.com/docs/en/permission-modes, rechecked 09/12/2026). A session that could not start
 * in auto is already in Manual, so the person looks at the line first instead of pressing blindly.
 */
function modeLines(profile: Profile): readonly string[] {
  return profile.caution === "careful"
    ? [
        'STEP 0 — Before anything else, ask me to look at the line under the prompt. If it doesn\'t say "⏸ manual mode on", I press Shift+Tab until it does (usually once). From now on, each time you act, Claude Code shows me a box asking for permission: tell me that Enter means Yes, and that the arrow keys let me choose No. Warn me that the setup shows several of these boxes, and that it is normal. Don\'t ask me a second time in the chat.',
        "",
      ]
    : [
        'STEP 0 — Tell me in two sentences that we are in auto mode ("⏵⏵ auto mode on" under the prompt): a safety checker reviews your actions, and Shift+Tab switches to Manual if I want you to ask before everything. Ask me once before you start creating files.',
        "",
      ];
}

function structureLines(profile: Profile): readonly string[] {
  const base = "  CLAUDE.md, START-HERE.txt, memory/me.md, memory/INDEX.md, memory/my-roadmap.md, projects/, inbox/, _trash/";
  return profile.caution === "careful"
    ? [`${base}, .claude/settings.json`, 'Write .claude/settings.json with exactly: { "permissions": { "defaultMode": "manual" } }']
    : [base];
}

function startHereIntro(profile: Profile): string {
  return profile.language === "en"
    ? "Write START-HERE.txt with exactly this content:"
    : `Write START-HERE.txt with this content, translated into ${LANGUAGE_NAMES[profile.language]}. Keep the commands and the words save, RESUME and /clear as they are:`;
}

function missionsFor(profile: Profile, archetypes: readonly Archetype[]): readonly string[] {
  return archetypes.find((a) => a.id === profile.archetype)?.missions ?? GENERIC_MISSIONS;
}

/**
 * The single prompt pasted into Claude Code. Same profile = same text.
 * Order matters: the person's own things come first and get saved (steps 1 to 4),
 * the outside tools come last (step 5), so a tool that fails never costs the rest.
 */
export function buildPrompt(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): string {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const normalized: Profile = { ...profile, picks };
  const picked = catalog.filter((i) => picks.includes(i.id));
  const early = toolBlocks(picked.filter((i) => i.early === true), profile);
  const late = toolBlocks(picked.filter((i) => i.early !== true), profile);
  const missions = missionsFor(profile, archetypes).map((m, n) => `  ${n + 1}. ${m}`);
  return [
    "Hi Claude. I'm a beginner and I set this up with Startite. Please build my personal workspace in the current folder, step by step.",
    `Talk to me in ${LANGUAGE_NAMES[profile.language]}. Before each step, tell me in one line what you're about to do.`,
    "Follow these steps exactly, don't improvise. If a step fails, explain it simply and suggest a fix.",
    "",
    ...modeLines(profile),
    "STEP 1 — Create this structure. Everything you create goes in this folder; the only exceptions are the tools of STEP 5, and you tell me each time:",
    ...structureLines(profile),
    "Write CLAUDE.md with exactly this content:",
    "---",
    buildClaudeMd(normalized, catalog, archetypes),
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
    'STEP 4 — Create memory/INDEX.md with a first project called "home-base" (keyword: RESUME HOME-BASE). Explain "save" and "RESUME" in 3 short sentences, then do my first "save" together. Tell me that from now on nothing is lost: if anything goes wrong, I close Claude, open it again in this folder and type RESUME HOME-BASE.',
    "",
    'STEP 5 — Set up my tools, one at a time, in this order. After each one, tell me in one line what it lets me do, and note it in memory/home-base.md as "done" or "to do later". If I say "later", or a tool fails twice, note it and move on:',
    ...late,
    "When STEP 5 is over, remove from CLAUDE.md the line of any tool that is not set up, and tell me which ones are left for later.",
    "",
    `Finish by showing me the folder tree you created, the line I paste to come back another day (${returnCommand(profile.os)}, then RESUME HOME-BASE; it is also in START-HERE.txt), and which mission you recommend I start with, and why.`,
  ].join("\n");
}
