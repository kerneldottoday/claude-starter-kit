import { GENERIC_MISSIONS } from "./archetypes";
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

/** One line per tool with something to set up. The connectors share one line, like in the prompt. */
function toolLines(items: readonly CatalogItem[], os: Os): readonly string[] {
  const connectors = items.filter((i) => i.connector !== undefined);
  return items.flatMap((i) => {
    if (i.connector !== undefined) {
      const line = `Connects ${listOf(connectors.map((c) => c.name))} in one trip to your browser${needs(connectors.map((c) => c.needsAccount))}`;
      return i === connectors[0] ? [line] : [];
    }
    return hasSteps(i, os) ? [i.summary ?? `Sets up ${i.name}${needs([i.needsAccount])}`] : [];
  });
}

/** Plain-English list of what Claude will do with the generated prompt, in the prompt's order. */
export function planSummary(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): readonly string[] {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const picked = catalog.filter((i) => picks.includes(i.id));
  const missions = archetypes.find((a) => a.id === profile.archetype)?.missions ?? GENERIC_MISSIONS;
  return [
    profile.caution === "careful"
      ? "Checks with you that Manual mode is on (Shift+Tab): Claude asks before every action"
      : "Explains auto mode in two sentences: a safety checker reviews its actions",
    "Creates your Claude folder, your house rules (CLAUDE.md) and a START-HERE note",
    ...toolLines(picked.filter((i) => i.early === true), profile.os),
    `Asks you ${INTERVIEW.rounds * INTERVIEW.perRound} short questions to get to know you`,
    `Writes your roadmap. Mission 1: ${missions[0]}`,
    "Does your first save with you: from here, nothing is lost",
    ...toolLines(picked.filter((i) => i.early !== true), profile.os),
    "Gives you the one line to paste when you come back another day",
  ];
}
