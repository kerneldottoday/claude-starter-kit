import type { Archetype, CatalogItem, Category } from "@/engine/types";
import type { AppText } from "./en/app";

/** The catalog with the words of the page. Only for what is shown: the prompt is always built from the English catalog. */
export function localizeCatalog(catalog: readonly CatalogItem[], text: AppText): readonly CatalogItem[] {
  if (text.lang === "en") return catalog;
  return catalog.map((item) => {
    const words = text.tools[item.id];
    if (!words) return item;
    return {
      ...item,
      name: words.name ?? item.name,
      blurb: words.blurb,
      needsAccount: item.needsAccount === null ? null : (words.account ?? item.needsAccount),
      ...(words.summary === undefined ? {} : { summary: words.summary }),
    };
  });
}

export function localizeArchetypes(archetypes: readonly Archetype[], text: AppText): readonly Archetype[] {
  return archetypes.map((a) => ({ ...a, ...text.profiles[a.id] }));
}

export function localizeCategories(categories: readonly Category[], text: AppText): readonly Category[] {
  return categories.map((c) => ({ ...c, title: text.categories[c.id] ?? c.title }));
}
