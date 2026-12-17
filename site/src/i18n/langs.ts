import { LANGUAGES } from "@/engine/share";
import type { Language } from "@/engine/types";

export { LANGUAGES };

/** The languages with their own address (/fr, /es, /de). English lives at the root. */
export const OTHER_LANGUAGES: readonly Language[] = LANGUAGES.filter((l) => l !== "en");

/** Each language in its own words: people look for theirs, not for its English name. */
export const LANGUAGE_LABEL: Readonly<Record<Language, string>> = { en: "English", fr: "Français", es: "Español", de: "Deutsch" };

export const OG_LOCALE: Readonly<Record<Language, string>> = { en: "en_US", fr: "fr_FR", es: "es_ES", de: "de_DE" };

/** The pages that exist in every language. */
export type PagePath = "" | "/legal";

/** "/" and "/legal" in English, "/fr" and "/fr/legal" in French. */
export function pathOf(lang: Language, page: PagePath = ""): string {
  const path = `${lang === "en" ? "" : `/${lang}`}${page}`;
  return path === "" ? "/" : path;
}

export function asLanguage(value: string): Language {
  const found = LANGUAGES.find((l) => l === value);
  if (!found) throw new Error(`unknown language: ${value}`);
  return found;
}

const DOCS = "https://code.claude.com/docs/en/";
/** Pages of claude.com that exist in the four languages. Checked on 17/12/2026, like the docs: same anchors everywhere. */
const CLAUDE_PAGES = /^https:\/\/claude\.com\/(pricing|download|marketplace|connectors)$/;

/** Anthropic's own page in the language of the reader, when it exists. Any other address is left as it is. */
export function localUrl(href: string, lang: Language): string {
  if (lang === "en") return href;
  if (href.startsWith(DOCS)) return `https://code.claude.com/docs/${lang}/${href.slice(DOCS.length)}`;
  return href.replace(CLAUDE_PAGES, `https://claude.com/${lang}/$1`);
}
