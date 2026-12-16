import { missionsFor } from "./archetypes";
import { PACKS } from "./catalogSkills";
import { INTERVIEW, listOf } from "./text";
import { normalizePicks } from "./selection";
import type { Archetype, CatalogItem, Os, Profile } from "./types";

function needs(accounts: readonly (string | null)[]): string {
  const unique = [...new Set(accounts.flatMap((a) => (a ? [a] : [])))];
  return unique.length > 0 ? ` (needs: ${listOf(unique)})` : "";
}

function hasSteps(item: CatalogItem, os: Os): boolean {
  return item.setup.some((s) => s.os === undefined || s.os === os);
}

/** One line per tool with something to set up. The connectors share one line, like in the prompt; so does a pack. */
function toolLines(items: readonly CatalogItem[], os: Os): readonly string[] {
  const connectors = items.filter((i) => i.connector !== undefined);
  return items.flatMap((i) => {
    if (i.connector !== undefined) {
      const line = `Connects ${listOf(connectors.map((c) => c.name))} in one trip to your browser${needs(connectors.map((c) => c.needsAccount))}`;
      return i === connectors[0] ? [line] : [];
    }
    if (i.pack !== undefined) {
      const members = items.filter((m) => m.pack === i.pack);
      const pack = PACKS.find((p) => p.id === i.pack);
      return pack && i === members[0] ? [`Installs ${pack.name}: ${listOf(members.map((m) => m.name))}`] : [];
    }
    return hasSteps(i, os) ? [i.summary ?? `Sets up ${i.name}${needs([i.needsAccount])}`] : [];
  });
}

function modeLine(profile: Profile): string {
  return profile.caution === "careful"
    ? "Checks with you that Manual mode is on (Shift+Tab): Claude asks before every action"
    : "Explains auto mode in two sentences: a safety checker reviews its actions";
}

/** The update prompt, in its order. Tools already in the person's CLAUDE.md are skipped by Claude. */
function updateSummary(profile: Profile, picked: readonly CatalogItem[]): readonly string[] {
  return [
    modeLine(profile),
    "Reads your folder and your notes first: it keeps everything, and asks before changing a file",
    "Checks your Claude Code version and which of your tools still answer, and helps you reconnect the others",
    "Looks for new versions of your Startite skills, and asks before updating one",
    "Compares your house rules with today's version and asks which new lines to add",
    "Saves where you are before touching any tool",
    ...toolLines(picked, profile.os).map((line) => `If you don't have it yet: ${line.charAt(0).toLowerCase()}${line.slice(1)}`),
    "Gives you the line to come back, and the word CHECKUP for next time",
  ];
}

/** Plain-English list of what Claude will do with the generated prompt, in the prompt's order. */
export function planSummary(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): readonly string[] {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const picked = catalog.filter((i) => picks.includes(i.id));
  if (profile.situation === "update") return updateSummary(profile, picked.filter((i) => i.early !== true));
  const missions = missionsFor(profile.archetypes, archetypes);
  return [
    modeLine(profile),
    "Creates your Claude folder, your house rules (CLAUDE.md) and a START-HERE note",
    ...toolLines(picked.filter((i) => i.early === true), profile.os),
    `Asks you ${INTERVIEW.rounds * INTERVIEW.perRound} short questions to get to know you`,
    `Writes your roadmap. Mission 1: ${missions[0]}`,
    "Does your first save with you: from here, nothing is lost",
    ...toolLines(picked.filter((i) => i.early !== true), profile.os),
    "Gives you the one line to paste when you come back another day",
  ];
}
