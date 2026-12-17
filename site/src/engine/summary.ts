import { GENERIC_MISSIONS, missionsFor } from "./archetypes";
import { PACKS } from "./catalogSkills";
import { fill, INTERVIEW, listOf } from "./text";
import { normalizePicks } from "./selection";
import type { Archetype, CatalogItem, Os, Profile } from "./types";

/** The sentences of "What Claude will do". Each one starts with a verb: an update puts "If you don't have it yet:" before it. */
export interface SummaryWords {
  readonly and: string;
  readonly needs: string;
  readonly connects: string;
  readonly installs: string;
  readonly setsUp: string;
  readonly manual: string;
  readonly auto: string;
  /** The update, before the tools. */
  readonly update: readonly string[];
  readonly ifMissing: string;
  readonly updateEnd: string;
  readonly folder: string;
  readonly questions: string;
  readonly roadmap: string;
  readonly firstSave: string;
  readonly end: string;
  readonly missions: readonly string[];
  /** The packs' names, when they are not the English ones. */
  readonly packs: Readonly<Record<string, string>>;
}

export const SUMMARY_EN: SummaryWords = {
  and: "and",
  needs: " (needs: {list})",
  connects: "Connects {list} in one trip to your browser",
  installs: "Installs {pack}: {list}",
  setsUp: "Sets up {name}",
  manual: "Checks with you that Manual mode is on (Shift+Tab): Claude asks before every action",
  auto: "Explains auto mode in two sentences: a safety checker reviews its actions",
  update: [
    "Reads your folder and your notes first: it keeps everything, and asks before changing a file",
    "Checks your Claude Code version and which of your tools still answer, and helps you reconnect the others",
    "Looks for new versions of your Startite skills, and asks before updating one",
    "Compares your house rules with today's version and asks which new lines to add",
    "Saves where you are before touching any tool",
  ],
  ifMissing: "If you don't have it yet: {line}",
  updateEnd: "Gives you the line to come back, and the word CHECKUP for next time",
  folder: "Creates your Claude folder, your house rules (CLAUDE.md) and a START-HERE note",
  questions: "Asks you {n} short questions to get to know you",
  roadmap: "Writes your roadmap. Mission 1: {mission}",
  firstSave: "Does your first save with you: from here, nothing is lost",
  end: "Gives you the one line to paste when you come back another day",
  missions: GENERIC_MISSIONS,
  packs: {},
};

function needs(accounts: readonly (string | null)[], w: SummaryWords): string {
  const unique = [...new Set(accounts.flatMap((a) => (a ? [a] : [])))];
  return unique.length > 0 ? fill(w.needs, { list: listOf(unique, w.and) }) : "";
}

function hasSteps(item: CatalogItem, os: Os): boolean {
  return item.setup.some((s) => s.os === undefined || s.os === os);
}

/** One line per tool with something to set up. The connectors share one line, like in the prompt; so does a pack. */
function toolLines(items: readonly CatalogItem[], os: Os, w: SummaryWords): readonly string[] {
  const connectors = items.filter((i) => i.connector !== undefined);
  const named = (list: readonly CatalogItem[]) => listOf(list.map((i) => i.name), w.and);
  return items.flatMap((i) => {
    if (i.connector !== undefined) {
      const line = `${fill(w.connects, { list: named(connectors) })}${needs(connectors.map((c) => c.needsAccount), w)}`;
      return i === connectors[0] ? [line] : [];
    }
    if (i.pack !== undefined) {
      const members = items.filter((m) => m.pack === i.pack);
      const pack = PACKS.find((p) => p.id === i.pack);
      return pack && i === members[0] ? [fill(w.installs, { pack: w.packs[pack.id] ?? pack.name, list: named(members) })] : [];
    }
    return hasSteps(i, os) ? [i.summary ?? `${fill(w.setsUp, { name: i.name })}${needs([i.needsAccount], w)}`] : [];
  });
}

/** The update prompt, in its order. Tools already in the person's CLAUDE.md are skipped by Claude. */
function updateSummary(profile: Profile, picked: readonly CatalogItem[], w: SummaryWords): readonly string[] {
  return [
    profile.caution === "careful" ? w.manual : w.auto,
    ...w.update,
    ...toolLines(picked, profile.os, w).map((line) => fill(w.ifMissing, { line: `${line.charAt(0).toLowerCase()}${line.slice(1)}` })),
    w.updateEnd,
  ];
}

/**
 * Plain list of what Claude will do with the generated prompt, in the prompt's order.
 * `catalog` and `archetypes` carry the names the page shows; `w` = the sentences, in the same language.
 */
export function planSummary(
  profile: Profile,
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  w: SummaryWords = SUMMARY_EN,
): readonly string[] {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const picked = catalog.filter((i) => picks.includes(i.id));
  if (profile.situation === "update") return updateSummary(profile, picked.filter((i) => i.early !== true), w);
  const missions = missionsFor(profile.archetypes, archetypes, w.missions);
  return [
    profile.caution === "careful" ? w.manual : w.auto,
    w.folder,
    ...toolLines(picked.filter((i) => i.early === true), profile.os, w),
    fill(w.questions, { n: INTERVIEW.rounds * INTERVIEW.perRound }),
    fill(w.roadmap, { mission: missions[0] ?? "" }),
    w.firstSave,
    ...toolLines(picked.filter((i) => i.early !== true), profile.os, w),
    w.end,
  ];
}
