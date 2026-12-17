import { fill } from "@/engine/text";

/** Months and order are written here, not asked from the browser: the page and the server must print the same thing. */
export interface DateWords {
  readonly months: readonly string[];
  readonly day: string;
  readonly dayYear: string;
}

export function formatDay(iso: string, words: DateWords, withYear = false): string {
  const [year, month, day] = iso.split("-").map(Number);
  const name = words.months[(month ?? 0) - 1];
  if (!year || !day || name === undefined) throw new Error(`invalid date: ${iso}`);
  return fill(withYear ? words.dayYear : words.day, { d: day, m: name, y: year });
}
