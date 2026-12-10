/** "A", "A and B", "A, B and C". */
/** The interview of the prompt. One place, so the prompt and the page summary always say the same number. */
export const INTERVIEW = { rounds: 2, perRound: 3 } as const;

export function listOf(names: readonly string[]): string {
  const last = names.at(-1);
  if (last === undefined) return "";
  return names.length === 1 ? last : `${names.slice(0, -1).join(", ")} and ${last}`;
}
