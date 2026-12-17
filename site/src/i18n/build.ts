import type { Card } from "@/engine/content";
import type { Language } from "@/engine/types";
import { localUrl } from "./langs";

/** The shape of the English texts, with any words in it: what every translation must fill, key by key. */
export type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

/** Title, body, and the words of the link when the card has one. */
export type CardWords = readonly [title: string, body: string, link?: string];

/** The English cards with other words. The addresses stay those of the English card, in the reader's language when they exist. */
export function translateCards(cards: readonly Card[], words: Readonly<Record<string, CardWords>>, lang: Language): readonly Card[] {
  return cards.map((card) => {
    const found = words[card.id];
    if (!found) throw new Error(`${lang}: no words for the card "${card.id}"`);
    const [title, body, label] = found;
    if ((card.link === undefined) !== (label === undefined)) throw new Error(`${lang}: the link of the card "${card.id}" does not match the English one`);
    if (!card.link || label === undefined) return { id: card.id, title, body };
    return { id: card.id, title, body, link: { label, href: localUrl(card.link.href, lang) } };
  });
}

/** French puts an unbreakable space before : ; ? ! and inside « ». Written once here, not in every sentence. */
export function frenchSpaces<T>(value: T): T {
  if (typeof value === "string") return value.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0") as T;
  if (Array.isArray(value)) return value.map(frenchSpaces) as T;
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === "href" ? v : frenchSpaces(v)])) as T;
}
