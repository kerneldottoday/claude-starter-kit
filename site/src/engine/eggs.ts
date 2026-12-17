/**
 * The winks of the page: words typed anywhere, an old game code, a crystal with opinions.
 * Pure rules here; components/Eggs.tsx listens and shows. Nothing is stored and nothing is sent.
 */

/** The three words Startite teaches. Typed on the page, they answer. */
export type MagicWord = "save" | "resume" | "clear";
const WORDS: readonly MagicWord[] = ["save", "resume", "clear"];
const LONGEST = Math.max(...WORDS.map((w) => w.length));

/** The last letters typed, after one more key. Any key that is not a letter (a space, a slash) starts over. */
export function typeKey(buffer: string, key: string): string {
  if (key.length !== 1) return buffer;
  return /[a-z]/i.test(key) ? `${buffer}${key.toLowerCase()}`.slice(-LONGEST) : "";
}

/** The magic word just finished, or null. "clear" counts with or without its slash: some browsers keep "/" for their own search. */
export function magicWord(buffer: string): MagicWord | null {
  return WORDS.find((w) => buffer.endsWith(w)) ?? null;
}

export const KONAMI: readonly string[] = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

/** How many keys of the code are right so far, after one more. KONAMI.length = the whole code. */
export function konamiStep(progress: number, key: string): number {
  if (key === "Shift") return progress;
  const pressed = key.length === 1 ? key.toLowerCase() : key;
  if (pressed === KONAMI[progress]) return progress + 1;
  // A third "up" is still two "up" in a row: the code can go on from there.
  if (pressed === "ArrowUp") return progress === 2 ? 2 : 1;
  return 0;
}

/** Midnight to five, on the person's own clock. */
export function isLate(hour: number): boolean {
  return hour >= 0 && hour < 5;
}

/** Four tools out of five: the crystal complains. */
const TOO_MANY = 0.8;

/** true for the one tick that goes over the limit, not for the ones after it. */
export function tipsTheScale(before: number, available: number): boolean {
  const limit = Math.ceil(available * TOO_MANY);
  return before + 1 === limit;
}
