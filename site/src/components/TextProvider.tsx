"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG, CATEGORIES } from "@/engine/catalog";
import type { Archetype, CatalogItem, Category } from "@/engine/types";
import type { AppText } from "@/i18n/en/app";
import { localizeArchetypes, localizeCatalog, localizeCategories } from "@/i18n/localize";

export interface Site {
  readonly t: AppText;
  /** The tools as the page shows them. Never give this one to buildPrompt: the prompt is in English. */
  readonly catalog: readonly CatalogItem[];
  readonly archetypes: readonly Archetype[];
  readonly categories: readonly Category[];
}

const SiteContext = createContext<Site | null>(null);

/** Hands the words of one language to every live part of the page. */
export function TextProvider({ text, children }: { readonly text: AppText; readonly children: ReactNode }) {
  const site = useMemo<Site>(
    () => ({
      t: text,
      catalog: localizeCatalog(CATALOG, text),
      archetypes: localizeArchetypes(ARCHETYPES, text),
      categories: localizeCategories(CATEGORIES, text),
    }),
    [text],
  );
  return <SiteContext value={site}>{children}</SiteContext>;
}

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite needs a TextProvider above it");
  return site;
}

export function useText(): AppText {
  return useSite().t;
}
