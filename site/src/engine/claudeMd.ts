import { chosenArchetypes } from "./archetypes";
import { normalizePicks } from "./selection";
import { listOf } from "./text";
import type { Archetype, CatalogItem, Language, Plan, Profile } from "./types";
import { LEVEL_UP_HINT, levelUpRule } from "./levelUp";

const PLAN_NAMES: Readonly<Record<Plan, string>> = { pro: "Pro", max: "Max", ultra: "Ultra" };

export const LANGUAGE_NAMES: Readonly<Record<Language, string>> = {
  en: "English",
  fr: "French",
  es: "Spanish",
  de: "German",
};

function aboutMe(profile: Profile, archetypes: readonly Archetype[]): string {
  const chosen = chosenArchetypes(profile.archetypes, archetypes);
  const label = chosen.length > 1 ? "My profiles" : "My profile";
  const lines = [
    profile.name ? `- Call me ${profile.name}.` : null,
    `- I use a ${COMPUTER[profile.os]} and the Claude ${PLAN_NAMES[profile.plan]} plan.`,
    profile.level === "new"
      ? "- I had never used a terminal before: explain every command in one simple sentence."
      : "- I have used a terminal a few times: keep explanations short.",
    chosen.length > 0 ? `- ${label}: ${listOf(chosen.map((a) => a.name))}. ${chosen.map((a) => a.tagline).join(" ")}` : null,
    "- Read memory/me.md at the start of every session.",
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
}

function safety(profile: Profile): string {
  return profile.caution === "careful"
    ? "- I chose Manual mode (⏸ manual mode on): ask me before every action. .claude/settings.json keeps it that way. Never suggest bypass mode."
    : "- I use auto mode (⏵⏵ auto mode on): a safety checker reviews your actions. Still ask me before anything that sends a message, costs money or deletes something. Never suggest bypass mode.";
}

const COMPUTER: Readonly<Record<Profile["os"], string>> = { mac: "Mac", windows: "Windows PC", linux: "Linux computer" };

/**
 * First line of "My tools" during the first-day setup only. CLAUDE.md is written at STEP 1, the tools
 * come at STEP 5: if the session stops in between, RESUME must not take them for connected.
 */
export const SETUP_NOTE =
  '- Setup not finished: while this line is here, a tool below is ready only if memory/home-base.md says "done".';

/** The CLAUDE.md written in the person's home base. Deterministic. */
export function buildClaudeMd(
  profile: Profile,
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  settingUp = false,
): string {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const tools = catalog.filter((i) => picks.includes(i.id)).map((i) => `- ${i.forClaude}`);
  return [
    "# My Claude — house rules (made with Startite)",
    "",
    "## About me",
    aboutMe(profile, archetypes),
    "",
    "## How to talk to me",
    `- Talk to me in ${LANGUAGE_NAMES[profile.language]}, plain and friendly. Explain technical words the first time.`,
    "- Before doing something big, say what you're about to do in one line.",
    "- Never delete or overwrite a file without asking me. Prefer moving things to _trash/.",
    "- Give me one clear recommendation, not ten options.",
    "",
    "## My projects",
    "- memory/INDEX.md = one line per project with its RESUME keyword.",
    "- memory/<project>.md = status, decisions, next step.",
    "- projects/<project>/ = the actual files. inbox/ = where I drop files for you.",
    "- The memory/ folder here is my save system. Claude Code's own automatic memory is a separate thing: never use it in place of \"save\".",
    "",
    "## Magic words",
    `- "save" → update memory/<current project>.md (what we did, where we are, next step) and its line in memory/INDEX.md, then tell me the RESUME keyword. ${LEVEL_UP_HINT}`,
    '- "RESUME <NAME>" → read memory/<name>.md and continue where we stopped. Start with 3 lines on where we are.',
    '- "new project <name>" → create projects/<name>/, memory/<name>.md and a line in memory/INDEX.md.',
    '- "CHECKUP" → after a long break: run claude update (it looks for a newer version and installs it), tell me in one line which version I have now, ask me to type /mcp and help me reconnect any tool that no longer answers, then give me 3 lines on where each project in memory/INDEX.md stands.',
    levelUpRule(profile.os),
    "",
    "## My tools",
    ...(settingUp ? [SETUP_NOTE] : []),
    ...tools,
    "",
    "## Keep me safe and efficient",
    safety(profile),
    '- If our conversation gets long, suggest: "save", then /clear, then RESUME.',
    "- If something could break my computer or cost money, stop and ask first.",
  ].join("\n");
}
