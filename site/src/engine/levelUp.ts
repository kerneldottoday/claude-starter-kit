import { DIRECTORY_URL } from "./catalogDirectory";
import { LVLUP_SKILL_URL, PACKS } from "./catalogSkills";
import { NEW_PICKS, NEW_PICKS_DAYS, type NewPick } from "./newPicks";
import { SKILL_UPDATE_STEPS, SKILL_VERSIONS, versionList, type SkillVersion } from "./skillVersions";
import type { CatalogItem, Os, SetupStep } from "./types";
import { shortTokens, weigh } from "./weight";

/**
 * LEVEL UP, the magic word for later, and /lvlup, its command (5-skills/lvlup): Claude reads the person's own notes,
 * finds their level and suggests one addition that fits. Both follow the same file, so the word copied months ago still works.
 * Their house rules only hold the word and the consent. The method and the tools are in 5-skills/LEVEL-UP.md,
 * downloaded when the word is typed: always up to date, and nothing to load at the start of a session.
 * Not called UPGRADE: Claude Code's own /upgrade command opens the page to pay for a bigger plan.
 * 5-skills/UPGRADE.md, the first address of the list, only points here: keep it for the rules already copied.
 */
export const LEVEL_UP_LIST_URL = "https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/LEVEL-UP.md";

/** The method and the short list fit in these first lines: Claude reads them alone, then only the part of the tool it chose.
 *  This number is written in house rules already copied on people's computers: never raise it, shorten the method instead. */
export const LEVEL_UP_HEAD = 70;

export function levelUpRule(os: Os): string {
  // In Windows PowerShell, "curl" alone is another program.
  const curl = os === "windows" ? "curl.exe" : "curl";
  return `- "LEVEL UP" → suggest one addition that fits what I really do: run ${curl} -fsSL -o memory/startite-list.md ${LEVEL_UP_LIST_URL}, read the first ${LEVEL_UP_HEAD} lines of that file and follow its "How to choose" part with my other notes in memory/. One suggestion at most, and nothing is installed before my yes.`;
}

/** Said at the end of a save: the person never has to think of the word. */
export const LEVEL_UP_HINT = 'If my notes show the same kind of task for the third time, end with: "Type LEVEL UP, I have an idea for you."';

const OS_LABEL: Readonly<Record<Os, string>> = { mac: "Mac", windows: "Windows", linux: "Linux" };
const WHERE = { claude: "in Claude", browser: "in my web browser", terminal: "in a new terminal window", screen: "on my screen" } as const;

/** What Claude shows first. The person reads their own habits in it, so every figure comes from their notes. */
const CHECK = [
  "```",
  "YOUR LEVEL   2 · Regular",
  "You do       newsletter (5 times), quotes in PDF (3 times)",
  "You use      PDF & Word, Gmail",
  "Asleep       Canva: never in your notes",
  "UPDATE       teach 1.1: shorter lessons",
  "NEXT         Sound like yourself (Humanizer)",
  "```",
];

const howToChoose = (versions: readonly SkillVersion[]): readonly string[] => [
  "# LEVEL UP: one addition at a time",
  "",
  'This file is for Claude, when the person types /lvlup or LEVEL UP. "I" and "me" are the person. It is generated from the Startite catalog (site/src/engine/levelUp.ts): don\'t edit it by hand.',
  "",
  "## How to choose",
  "",
  '1. **Read what is here:** "My tools" in CLAUDE.md, my notes in memory/ (not startite-list.md: that is this list), and the names in projects/ and .claude/skills/. My notes stay on this computer: never search the web with them.',
  `2. **Compare my Startite skills** with today's versions: ${versionList(versions)}. The version is at the top of each .claude/skills/<skill>/SKILL.md; none written means 1.0. For each older one, put its new version and what changed on the UPDATE line of the check, whatever else you find. Skills I don't have are not updates.`,
  '3. **Find my level** from what you read, without asking me. **1 · Starting**: fewer than 3 projects (home-base doesn\'t count). **2 · Regular**: 3 projects or more. **3 · On your own**: 3 projects or more, and either 3 "yes" under "Level ups" in memory/home-base.md, or a skill I made myself in .claude/skills/ (grill-me, show-me, teach and lvlup come from Startite). It says where I am, it is not a grade.',
  '4. **Find a real need:** a task that comes back in my notes, or a place where I got stuck. If nothing stands out, NEXT is "nothing for now", at any level: that is a good answer. Show me the check of step 7, skip step 8 (at level 3, give me "The way out" instead if I haven\'t seen it yet), and go on to step 9.',
  '5. **Look at what I have.** If something in "My tools" already does it, NEXT is to use that: show me how instead of adding a tool.',
  `6. **Otherwise choose one tool below** that meets this need and works on my computer. Skip the ones I refused (they are under "Level ups"), and the lines marked NEW that were checked more than ${NEW_PICKS_DAYS} days ago. Nothing fits? At level 1, NEXT is "nothing for now". At level 2: for a task of my own that I repeat, offer to turn it into a skill with "Make your own skills"; for an app I use, look for it in Claude's own directory (${DIRECTORY_URL}) and check who makes it, what it asks for and what it can do. At level 3: NEXT is "the way out", the last part of this file; read it and give it to me instead of step 8.`,
  "7. **Show me the check,** in my language, in this shape. Count only what is written in my notes, never guess a figure, and leave out a line that would be empty:",
  ...CHECK,
  '8. **Under it, in four short lines:** what you noticed, what the tool would change for me, who makes it (say it plainly when it is a community tool) and whether it needs an account, and its weight at the start of each session. Then ask me for a yes or a no. If something is asleep, add that I can switch it off: /mcp for an app, /skills for a skill. Never remove it yourself.',
  '9. **If there is an UPDATE line,** ask me for a yes or a no about it, on its own. After a yes, follow "Updating a Startite skill", after the tools.',
  '10. **After a yes to a tool,** read its part under "Setting them up" (search for its name), follow the steps one by one, tell me what each command does in one plain line, add its line to "My tools", and show me how to try it on something of mine. **After a no,** don\'t insist.',
  '11. **Each time, add one line** in memory/home-base.md, under "Level ups": the date, my level, what you suggested (or "nothing"), and my answer, yes or no.',
  `12. If .claude/skills/lvlup/SKILL.md is missing, end by offering me the command /lvlup, the same thing in one word. After a yes, run: curl (curl.exe on Windows) -fsSL --create-dirs -o .claude/skills/lvlup/SKILL.md ${LVLUP_SKILL_URL}`,
  "",
  "## The tools, in short",
  "",
];

const UPDATING = ["", "## Updating a Startite skill", "", `One skill at a time, only after my yes: ${SKILL_UPDATE_STEPS}`];

/** Level 3 only: the list has nothing more to give, and that is the goal. Read when it is needed, so it stays out of the head. */
const THE_WAY_OUT = [
  "",
  "## The way out",
  "",
  'Show this once, and write "way out shown" under "Level ups". Another day, one line is enough: the list has nothing new for me.',
  "",
  "Tell me that I have outgrown Startite's list, that this was the goal, and that my folder, my notes and my words keep working. Then give me these four doors, one short line each, starting with the one that fits what you saw in my notes:",
  "",
  "- **Choose:** type /plugin and open Discover, Anthropic's official shop, or look at https://claude.com/marketplace. Give me the word to search for. Startite has not checked what is there, and a plugin can run programs on my computer. So first: who makes it, what it asks for, what it can do.",
  '- **Make:** turn a task I repeat into a skill of my own, with "Make your own skills".',
  "- **Learn:** Anthropic's free lessons (https://academy.claude.com), and what to add when, by Claude Code's own team (https://code.claude.com/docs/en/features-overview).",
  "- **Tidy:** /doctor checks the whole setup, /skill-doctor shows the skills I never use and what they weigh.",
  "",
  "If I ask what is popular right now, https://github.com/trending is the place to look. It shows what developers like this week, with no safety check: never install something for me from there without the same three questions and my yes.",
];

function stepText(step: SetupStep): string {
  const os = step.os ? `(${OS_LABEL[step.os]}) ` : "";
  return step.by === "claude" ? `  - ${os}Run: \`${step.run}\`` : `  - ${os}Ask me to do this ${WHERE[step.where]}, then wait for "done": ${step.action}`;
}

function maker(item: CatalogItem): string {
  if (item.origin === "community") return `a community tool by ${item.by}, not by Anthropic`;
  return item.by ?? (item.origin === "startite" ? "Startite" : "Anthropic");
}

function steps(item: CatalogItem): readonly string[] {
  if (item.connector !== undefined) {
    return [`  - Ask me to do this in my web browser, then wait for "done": Go to claude.ai/customize/connectors, add ${item.connector}, and log in.`, "  - Then ask me to type /mcp: it should be listed."];
  }
  const pack = PACKS.find((p) => p.id === item.pack);
  return pack ? [`  - Run: \`${pack.run}\` (one install for the ${pack.name} pack)`] : item.setup.map(stepText);
}

function entry(item: CatalogItem): string {
  const pack = PACKS.find((p) => p.id === item.pack);
  const outside = item.outside ?? pack?.outside;
  const note = item.note ?? pack?.note;
  return [
    `### ${item.name}`,
    "",
    ...(outside ? [`- Changes outside my Claude folder: ${outside}`] : []),
    ...(note ? [`- Good to know: ${note}`] : []),
    "- Steps:",
    ...steps(item),
    `- Line for "My tools": ${item.forClaude}`,
  ].join("\n");
}

const isNew = (item: CatalogItem | NewPick): item is NewPick => "tokens" in item;

/** One line per tool: enough to choose, and to say who makes it and what it weighs. */
function short(item: CatalogItem | NewPick, catalog: readonly CatalogItem[]): string {
  const added = isNew(item) ? item.tokens : weigh(catalog, [item.id]).total - weigh(catalog, []).total;
  const facts = [
    ...(isNew(item) ? [`checked on ${item.verifiedAt}`] : []),
    maker(item),
    item.needsAccount ? `account: ${item.needsAccount}` : "no account",
    added > 0 ? `${shortTokens(added)} tokens` : "weighs almost nothing",
    ...(item.os.length < 3 ? [`${item.os.map((o) => OS_LABEL[o]).join(" and ")} only`] : []),
  ];
  return `- ${isNew(item) ? "NEW " : ""}**${item.name}**: ${item.blurb}. (${facts.join(" · ")})`;
}

/** The content of 5-skills/LEVEL-UP.md. `npx vitest run -u` writes it again after a change in the catalog. */
export function buildLevelUpList(catalog: readonly CatalogItem[], fresh: readonly NewPick[] = NEW_PICKS, versions: readonly SkillVersion[] = SKILL_VERSIONS): string {
  const known = catalog.filter((i) => i.locked !== true && (i.setup.length > 0 || i.connector !== undefined || i.pack !== undefined));
  const tools = [...known, ...fresh];
  return `${[...howToChoose(versions), ...tools.map((i) => short(i, catalog)), "", "## Setting them up", ...tools.flatMap((i) => ["", entry(i)]), ...UPDATING, ...THE_WAY_OUT].join("\n")}\n`;
}
