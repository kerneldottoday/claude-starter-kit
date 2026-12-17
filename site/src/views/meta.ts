import type { Metadata } from "next";
import type { Language } from "@/engine/types";
import { LANGUAGES, OG_LOCALE, pathOf, type PagePath } from "@/i18n/langs";
import { TEXTS } from "@/i18n/texts";
import { SITE_URL } from "@/site";

/** The picture shown when a link is shared. Kept in public/: with one layout per language, Next no longer adds it by itself. */
const IMAGE = { type: "image/png", width: 1200, height: 630 } as const;

/** The same page in the four languages, for search engines. English is the one shown when none fits. */
export function alternates(page: PagePath): Readonly<Record<string, string>> {
  const all = LANGUAGES.map((l) => [l, `${SITE_URL}${pathOf(l, page)}`] as const);
  return { ...Object.fromEntries(all), "x-default": `${SITE_URL}${pathOf("en", page)}` };
}

export function homeMeta(lang: Language): Metadata {
  const { title, description, imageAlt: alt } = TEXTS[lang].page.meta;
  const url = pathOf(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: alternates("") },
    openGraph: { type: "website", url, siteName: "Startite", title, description, locale: OG_LOCALE[lang], images: [{ ...IMAGE, url: "/opengraph-image.png", alt }] },
    twitter: { card: "summary_large_image", title, description, images: [{ ...IMAGE, url: "/twitter-image.png", alt }] },
  };
}

export function legalMeta(lang: Language): Metadata {
  const { legalTitle, legalDescription } = TEXTS[lang].page.meta;
  return {
    title: legalTitle,
    description: legalDescription,
    alternates: { canonical: `${SITE_URL}${pathOf(lang, "/legal")}`, languages: alternates("/legal") },
  };
}

export function lostMeta(lang: Language): Metadata {
  return { title: TEXTS[lang].page.meta.lostTitle, robots: { index: false }, alternates: { canonical: null } };
}
