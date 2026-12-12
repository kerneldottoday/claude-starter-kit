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
