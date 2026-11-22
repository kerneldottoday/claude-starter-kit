import { GENERIC_MISSIONS } from "./archetypes";
import { normalizePicks } from "./selection";
import type { Archetype, CatalogItem, Profile } from "./types";

/** Plain-English list of what Claude will do with the generated prompt, in order. */
export function planSummary(profile: Profile, catalog: readonly CatalogItem[], archetypes: readonly Archetype[]): readonly string[] {
  const picks = normalizePicks(catalog, profile.picks, profile.os);
  const tools = catalog
    .filter((i) => picks.includes(i.id) && i.setup.some((s) => s.os === undefined || s.os === profile.os))
    .map((i) => i.summary ?? `Sets up ${i.name}${i.needsAccount ? ` (needs: ${i.needsAccount})` : ""}`);
  const missions = archetypes.find((a) => a.id === profile.archetype)?.missions ?? GENERIC_MISSIONS;
  return [
    profile.caution === "careful"
      ? "Asks you to press Shift+Tab once: Manual mode, Claude asks before every action"
      : "Explains auto mode in two sentences: a safety checker reviews its actions",
    "Creates your Claude folder and your house rules (CLAUDE.md)",
    ...tools,
    "Asks you 6 short questions to get to know you",
    `Writes your roadmap. Mission 1: ${missions[0]}`,
    "Does your first save with you, so it remembers next time",
  ];
}
