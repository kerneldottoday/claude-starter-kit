import { PACKS } from "./catalogSkills";
import { listOf } from "./text";
import type { CatalogItem, Os, Pack, Profile, SetupStep } from "./types";

/** Pieces shared by the first-day prompt and the update prompt. */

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

/** A community tool is never a surprise: Claude says who made it before touching anything. */
function community(item: CatalogItem): readonly string[] {
  return item.origin === "community"
    ? [`   - Tell me first that this one is a community tool: made by ${item.by}, not by Anthropic. I ticked it myself on the Startite page.`]
    : [];
}

function toolBlock(item: CatalogItem, os: Os, careful: boolean): string | null {
  const steps = item.setup.filter((s) => s.os === undefined || s.os === os);
  if (steps.length === 0) return null;
  return [
    `- ${item.name}: ${item.blurb}.${account(item)}`,
    ...unverified(item, "This one"),
    ...community(item),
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

/** The picked members of one pack: a single install for all of them. */
function packBlock(pack: Pack, members: readonly CatalogItem[], careful: boolean): string {
  return [
    `- ${pack.name} (for ${listOf(members.map((m) => m.name))}): one install brings them all.`,
    ...members.map((m) => `   · ${m.name}: ${m.blurb}.`),
    `   - Tell me first that this one changes something outside my Claude folder: ${pack.outside}.`,
    `   - ${pack.note}`,
    stepLine({ by: "claude", run: pack.run }, careful),
  ].join("\n");
}

/** The pack of an item, and its picked members, when the item is the first of them. */
function packOf(item: CatalogItem, items: readonly CatalogItem[]): readonly [Pack, readonly CatalogItem[]] | null {
  const pack = PACKS.find((p) => p.id === item.pack);
  const members = items.filter((i) => i.pack === item.pack);
  return pack && members[0] === item ? [pack, members] : null;
}

/** Tool blocks in catalog order. The connectors share one block, placed where the first of them stands; so do the members of a pack. */
export function toolBlocks(items: readonly CatalogItem[], profile: Profile): readonly string[] {
  const connectors = items.filter((i) => i.connector !== undefined);
  const careful = profile.caution === "careful";
  return items.flatMap((i) => {
    if (i.connector !== undefined) return i === connectors[0] ? [connectorBlock(connectors)] : [];
    if (i.pack !== undefined) {
      const found = packOf(i, items);
      return found ? [packBlock(found[0], found[1], careful)] : [];
    }
    const block = toolBlock(i, profile.os, careful);
    return block === null ? [] : [block];
  });
}

/**
 * Claude Code starts in auto mode since v2.1.283. From auto, the first Shift+Tab gives Manual
 * (code.claude.com/docs/en/permission-modes, rechecked 09/12/2026). A session that could not start
 * in auto is already in Manual, so the person looks at the line first instead of pressing blindly.
 */
export function modeLines(profile: Profile): readonly string[] {
  return profile.caution === "careful"
    ? [
        'STEP 0 — Before anything else, ask me to look at the line under the prompt. If it doesn\'t say "⏸ manual mode on", I press Shift+Tab until it does (usually once). From now on, each time you act, Claude Code shows me a box asking for permission: tell me that Enter means Yes, and that the arrow keys let me choose No. Warn me that the setup shows several of these boxes, and that it is normal. That box is the question: don\'t ask me the same thing in the chat as well.',
        "",
      ]
    : [
        'STEP 0 — Tell me in two sentences that we are in auto mode ("⏵⏵ auto mode on" under the prompt): a safety checker reviews your actions, and Shift+Tab switches to Manual if I want you to ask before everything. Ask me once before you start creating files.',
        "",
      ];
}
