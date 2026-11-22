import type { CatalogItem } from "./types";

const DAY_MS = 86_400_000;

function parseDay(iso: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error(`invalid date: ${iso}`);
  const ms = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(ms)) throw new Error(`invalid date: ${iso}`);
  return ms;
}

/** Ids of entries never verified, or verified more than `maxDays` before `today` (YYYY-MM-DD). */
export function staleItems(catalog: readonly CatalogItem[], today: string, maxDays: number): readonly string[] {
  const now = parseDay(today);
  return catalog
    .filter((i) => i.verifiedAt === null || (now - parseDay(i.verifiedAt)) / DAY_MS > maxDays)
    .map((i) => i.id);
}
