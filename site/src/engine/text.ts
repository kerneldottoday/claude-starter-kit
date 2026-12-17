/** "A", "A and B", "A, B and C". */
/** The interview of the prompt. One place, so the prompt and the page summary always say the same number. */
export const INTERVIEW = { rounds: 2, perRound: 3 } as const;

export function listOf(names: readonly string[], and = "and"): string {
  const last = names.at(-1);
  if (last === undefined) return "";
  return names.length === 1 ? last : `${names.slice(0, -1).join(", ")} ${and} ${last}`;
}

/** Puts values in a sentence: fill("{n} tools", { n: 3 }) = "3 tools". A missing value is a bug in the page: it throws. */
export function fill(template: string, values: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) throw new Error(`"${template}": no value for {${key}}`);
    return String(value);
  });
}
