import { DIRECTORY_URL } from "./catalogDirectory";
import { PACKS } from "./catalogSkills";
import type { CatalogItem, Os, SetupStep } from "./types";
import { shortTokens, weigh } from "./weight";

/**
 * LEVEL UP, the magic word for later: Claude reads the person's own notes and suggests one addition that fits.
 * Their house rules only hold the word and the consent. The method and the tools are in 5-skills/LEVEL-UP.md,
 * downloaded when the word is typed: always up to date, and nothing to load at the start of a session.
 * Not called UPGRADE: Claude Code's own /upgrade command opens the page to pay for a bigger plan.
 * 5-skills/UPGRADE.md, the first address of the list, only points here: keep it for the rules already copied.
 */
export const LEVEL_UP_LIST_URL = "https://raw.githubusercontent.com/kerneldottoday/startite/main/5-skills/LEVEL-UP.md";

/** The method and the short list fit in these first lines: Claude reads them alone, then only the part of the tool it chose. */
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

const HOW_TO_CHOOSE = [
  "# LEVEL UP: one addition at a time",
  "",
  'This file is for Claude, when the person types LEVEL UP. "I" and "me" are the person.',
  "It is generated from the Startite catalog (site/src/engine/levelUp.ts): don't edit it by hand.",
  "",
  "## How to choose",
  "",
  "1. **Find a real need.** In my notes (memory/, and what I left in projects/), look for a task that comes back, or a place where I got stuck. If nothing stands out, tell me that I need nothing for now, and stop there: that is a good answer.",
  '2. **Look at what I have.** If something in "My tools" (CLAUDE.md) already does it, show me how to use that instead of adding a tool.',
  '3. **Choose one tool below** that meets this need and works on my computer. Skip the ones I refused: they are in memory/home-base.md, under "Level ups".',
  `4. **Nothing fits?** If it is a task of my own that I repeat, offer to turn it into a skill with "Make your own skills". If it is about an app I use, look for it in Claude's own directory (${DIRECTORY_URL}) and check three things: who makes it, what it asks for, what it can do.`,
  "5. **Tell me in four short lines:** what you noticed in my notes, what the tool would change for me, who makes it (say it plainly when it is a community tool) and whether it needs an account, and its weight at the start of each session. Then ask me for a yes or a no.",
  '6. **After a yes,** read its part under "Setting them up" (search for its name), follow the steps one by one, tell me what each command does in one plain line, add its line to "My tools", and show me how to try it on something of mine. **After a no,** don\'t insist.',
  '7. Either way, write the date, the tool and my answer in memory/home-base.md, under "Level ups".',
  "8. If one of my tools never shows up in my notes, tell me in one line that I can switch it off: /mcp for an app, /skills for a skill. Never remove it yourself.",
  "",
  "## The tools, in short",
  "",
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

/** One line per tool: enough to choose, and to say who makes it and what it weighs. */
function short(item: CatalogItem, catalog: readonly CatalogItem[]): string {
  const added = weigh(catalog, [item.id]).total - weigh(catalog, []).total;
  const facts = [
    maker(item),
    item.needsAccount ? `account: ${item.needsAccount}` : "no account",
    added > 0 ? `${shortTokens(added)} tokens` : "weighs almost nothing",
    ...(item.os.length < 3 ? [`${item.os.map((o) => OS_LABEL[o]).join(" and ")} only`] : []),
  ];
  return `- **${item.name}**: ${item.blurb}. (${facts.join(" · ")})`;
}

/** The content of 5-skills/LEVEL-UP.md. `npx vitest run -u` writes it again after a change in the catalog. */
export function buildLevelUpList(catalog: readonly CatalogItem[]): string {
  const tools = catalog.filter((i) => i.locked !== true && (i.setup.length > 0 || i.connector !== undefined || i.pack !== undefined));
  return `${[...HOW_TO_CHOOSE, ...tools.map((i) => short(i, catalog)), "", "## Setting them up", ...tools.flatMap((i) => ["", entry(i)])].join("\n")}\n`;
}
