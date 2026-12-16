import { SITE_URL } from "../site";
import { buildClaudeMd, LANGUAGE_NAMES } from "./claudeMd";
import { returnCommand } from "./install";
import { modeLines, toolBlocks } from "./promptParts";
import { normalizePicks } from "./selection";
import { SKILL_UPDATE_STEPS, versionList } from "./skillVersions";
import { buildStartHere } from "./startHere";
import type { Archetype, CatalogItem, Profile } from "./types";

function startHereLine(profile: Profile): string {
  const translated = profile.language === "en" ? "" : `, translated into ${LANGUAGE_NAMES[profile.language]}`;
  return `Same with START-HERE.txt: if mine is missing something from this version${translated}, show me what and ask before adding it:`;
}

/**
 * The prompt for someone coming back to a folder made with Startite. Same profile = same text.
 * It reads before it writes, never replaces the person's files, checks the tools already there,
 * and saves before any new tool is touched, like the first-day prompt.
 */
export function buildUpdatePrompt(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): string {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const normalized: Profile = { ...profile, picks };
  /** The "early" tools belong to the first-day interview: someone coming back already has a profile. */
  const tools = toolBlocks(
    catalog.filter((i) => picks.includes(i.id) && i.early !== true),
    profile,
  );
  const back = returnCommand(profile.os);
  return [
    "Hi Claude. I set up this folder with Startite a while ago and I'm coming back after a break. Please bring it up to date, step by step, without losing anything.",
    `Talk to me in ${LANGUAGE_NAMES[profile.language]}. Before each step, tell me in one line what you're about to do. When you run a command, tell me in one plain line what it does, and don't show me the command itself unless I ask.`,
    "Follow these steps exactly, don't improvise. Never delete or overwrite one of my files: when something should change, show me the change and ask me first. If a step fails, explain it simply and suggest a fix.",
    "",
    ...modeLines(profile),
    `STEP 1 — Check that we are in the right place. If this folder has no CLAUDE.md or no memory/INDEX.md, stop: tell me to type exit, paste ${back} to open my Claude folder, and paste this prompt again. If I never had a Claude folder, tell me to choose "New to Claude Code" on ${SITE_URL} instead.`,
    "Read CLAUDE.md, memory/me.md and memory/INDEX.md. Tell me in 3 short lines what you found: my projects, my tools, and anything that looks out of date.",
    "",
    "STEP 2 — Check what is already there:",
    "- Run claude --version and tell me which version I have (I ran claude update just before opening this folder).",
    '- Ask me to type /mcp, then tell me in plain words which tools answer and which don\'t. Help me reconnect each one that doesn\'t (the connectors come back from claude.ai/customize/connectors). If I say "later", note it and move on.',
    `- Compare the Startite skills I have in .claude/skills/ with today's versions: ${versionList()}. The version is at the top of each SKILL.md; none written means 1.0. If one is older, tell me what changed and ask me. After a yes: ${SKILL_UPDATE_STEPS}`,
    "",
    "STEP 3 — My house rules. Below is the CLAUDE.md Startite writes today for my choices. Don't replace mine: compare them, list in plain words what this version has that mine doesn't (magic words, tools, safety lines), and ask me which ones to add. Everything I wrote myself stays.",
    "---",
    buildClaudeMd(normalized, catalog, archetypes),
    "---",
    startHereLine(profile),
    "---",
    buildStartHere(profile.os),
    "---",
    "",
    'STEP 4 — Do a "save" in memory/home-base.md: what we checked, what changed, what is left. Tell me that next time I come back after a long break, I can just type CHECKUP.',
    "",
    'STEP 5 — New tools. For each tool below: if it is already in the "My tools" part of my CLAUDE.md: skip it. Otherwise set it up, one at a time. After each one, tell me in one line what it lets me do, add its line to "My tools", and note it in memory/home-base.md as "done" or "to do later". If I say "later", or a tool fails twice, note it and move on:',
    ...tools,
    "",
    `Finish with a few lines: what changed today, which tools are left for later, and the line I paste to come back another day (${back}, then RESUME HOME-BASE).`,
  ].join("\n");
}
