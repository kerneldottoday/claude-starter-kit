import { chosenArchetypes, MAX_ARCHETYPES } from "./archetypes";
import type { Archetype, ArchetypeId, CatalogItem, Os } from "./types";

function findItem(catalog: readonly CatalogItem[], id: string): CatalogItem {
  const item = catalog.find((i) => i.id === id);
  if (!item) throw new Error(`unknown item: ${id}`);
  return item;
}

/** Locked essentials, in catalog order. */
export function initialPicks(catalog: readonly CatalogItem[]): readonly string[] {
  return catalog.filter((i) => i.locked).map((i) => i.id);
}

/** Dedupe, always add essentials, drop items not available on `os`, sort in catalog order. */
export function normalizePicks(catalog: readonly CatalogItem[], picks: readonly string[], os: Os): readonly string[] {
  const wanted = new Set(picks.map((id) => findItem(catalog, id).id));
  return catalog.filter((i) => (i.locked || wanted.has(i.id)) && i.os.includes(os)).map((i) => i.id);
}

/** Tick or untick one item. Locked items cannot be unticked. Returns a new array. */
export function togglePick(catalog: readonly CatalogItem[], picks: readonly string[], id: string): readonly string[] {
  const item = findItem(catalog, id);
  if (item.locked) return picks;
  const next = picks.includes(id) ? picks.filter((p) => p !== id) : [...picks, id];
  return catalog.filter((i) => next.includes(i.id)).map((i) => i.id);
}

/** Essentials + the archetype's picks, in catalog order. */
export function applyArchetype(
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  id: ArchetypeId,
): readonly string[] {
  const archetype = archetypes.find((a) => a.id === id);
  if (!archetype) throw new Error(`unknown archetype: ${String(id)}`);
  const wanted = new Set([...initialPicks(catalog), ...archetype.picks]);
  return catalog.filter((i) => wanted.has(i.id)).map((i) => i.id);
}

/** True when a picked tool is installed with git: on Windows the Git step stops being optional. */
export function needsGit(catalog: readonly CatalogItem[], picks: readonly string[]): boolean {
  return catalog.some((i) => i.needsGit === true && picks.includes(i.id));
}

/** The profiles that are lit, the ticked boxes, and the boxes the person ticked themselves. */
export interface Choice {
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
  readonly byHand: readonly string[];
}

function inOrder(catalog: readonly CatalogItem[], ids: readonly string[]): readonly string[] {
  return catalog.filter((i) => ids.includes(i.id)).map((i) => i.id);
}

/** Tick or untick one box by hand: the page remembers it, so that turning a profile off never takes it away. */
export function toggleByHand(catalog: readonly CatalogItem[], choice: Choice, id: string): Choice {
  const picks = togglePick(catalog, choice.picks, id);
  const byHand = picks.includes(id) ? [...choice.byHand.filter((p) => p !== id), id] : choice.byHand.filter((p) => p !== id);
  return { ...choice, picks, byHand };
}

/**
 * Light a profile on or off. On: its boxes are added to the ones already ticked. Off: its boxes go,
 * except the ones another lit profile asks for and the ones ticked by hand. A fourth profile is refused.
 */
export function toggleArchetype(
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  choice: Choice,
  id: ArchetypeId,
): Choice {
  const target = archetypes.find((a) => a.id === id);
  if (!target) throw new Error(`unknown archetype: ${String(id)}`);
  if (!choice.archetypes.includes(id)) {
    if (choice.archetypes.length >= MAX_ARCHETYPES) return choice;
    return { ...choice, archetypes: [...choice.archetypes, id], picks: inOrder(catalog, [...choice.picks, ...target.picks]) };
  }
  const left = choice.archetypes.filter((a) => a !== id);
  const kept = new Set([...chosenArchetypes(left, archetypes).flatMap((a) => a.picks), ...choice.byHand]);
  const picks = choice.picks.filter((p) => !target.picks.includes(p) || kept.has(p));
  return { ...choice, archetypes: left, picks };
}

/** The boxes of a link that no lit profile explains: the person ticked them. */
export function handPicked(
  catalog: readonly CatalogItem[],
  archetypes: readonly Archetype[],
  ids: readonly ArchetypeId[],
  picks: readonly string[],
): readonly string[] {
  const explained = new Set([...initialPicks(catalog), ...chosenArchetypes(ids, archetypes).flatMap((a) => a.picks)]);
  return picks.filter((p) => !explained.has(p));
}
