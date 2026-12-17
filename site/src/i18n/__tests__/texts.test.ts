import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG, CATEGORIES } from "@/engine/catalog";
import { QUESTIONS } from "@/engine/quiz";
import type { Language } from "@/engine/types";
import { OTHER_LANGUAGES } from "../langs";
import { localizeArchetypes, localizeCatalog, localizeCategories } from "../localize";
import { parseRich } from "../rich";
import { TEXTS } from "../texts";

type Leaf = readonly [path: string, text: string];

function leaves(value: unknown, path = ""): readonly Leaf[] {
  if (typeof value === "string") return [[path, value]];
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
}

const placeholders = (text: string): readonly string[] => [...new Set(text.match(/\{\w+\}/g) ?? [])].sort();
const linkKeys = (text: string): readonly string[] => parseRich(text).flatMap((p) => p.link ?? []).sort();

/** Words the English page takes from the engine (tools, profiles, categories), or does not need (the note about the English prompt). */
const ONLY_TRANSLATED = /^app\.(result\.promptNote|summary\.packs|(tools|profiles|categories)\.)/;
const english = new Map(leaves(TEXTS.en));

describe.each(OTHER_LANGUAGES)("the %s texts", (lang: Language) => {
  const words = leaves(TEXTS[lang]).filter(([path]) => !ONLY_TRANSLATED.test(path));

  it("say as much as the English ones, list by list", () => {
    const paths = words.map(([path]) => path).sort();
    expect(paths).toEqual([...english.keys()].filter((path) => !ONLY_TRANSLATED.test(path)).sort());
  });

  it("leave nothing empty", () => {
    expect(leaves(TEXTS[lang]).filter(([, text]) => text.trim() === "").map(([path]) => path)).toEqual([]);
  });

  it("keep every {value} and every link", () => {
    const wrong = words.filter(([path, text]) => {
      const source = english.get(path) ?? "";
      return String(placeholders(text)) !== String(placeholders(source)) || String(linkKeys(text)) !== String(linkKeys(source));
    });
    expect(wrong).toEqual([]);
  });

  it("name every tool, with an account and a summary line where the English one has them", () => {
    const { tools } = TEXTS[lang].app;
    expect(Object.keys(tools).sort()).toEqual(CATALOG.map((i) => i.id).sort());
    expect(CATALOG.filter((i) => i.summary && !tools[i.id]?.summary).map((i) => i.id)).toEqual([]);
    expect(CATALOG.filter((i) => /\(/.test(i.needsAccount ?? "") && !tools[i.id]?.account).map((i) => i.id)).toEqual([]);
    expect(CATALOG.filter((i) => i.needsAccount === null && tools[i.id]?.account).map((i) => i.id)).toEqual([]);
  });

  it("keep the magic words as they are typed", () => {
    const all = leaves(TEXTS[lang]).map(([, text]) => text).join("\n");
    for (const word of ["save", "RESUME HOME-BASE", "/clear", "CHECKUP", "/lvlup", "START-HERE", "CLAUDE.md"]) expect(all).toContain(word);
  });

  it("changes only words in the catalog, never what a tool is", () => {
    const strip = (items: ReturnType<typeof localizeCatalog>) => items.map(({ name: _n, blurb: _b, needsAccount: _a, summary: _s, ...rest }) => rest);
    expect(strip(localizeCatalog(CATALOG, TEXTS[lang].app))).toEqual(strip(CATALOG));
  });
});

describe("every language", () => {
  it.each(["en", ...OTHER_LANGUAGES] as const)("%s names each category, profile and quiz answer", (lang) => {
    const { app } = TEXTS[lang];
    for (const c of localizeCategories(CATEGORIES, app)) expect(c.title).toBeTruthy();
    localizeArchetypes(ARCHETYPES, app).forEach((a, i) => expect(a.missions).toHaveLength(ARCHETYPES[i]?.missions.length ?? -1));
    if (lang !== "en") {
      expect(Object.keys(app.categories).sort()).toEqual(CATEGORIES.map((c) => c.id).sort());
      expect(Object.keys(app.profiles).sort()).toEqual(ARCHETYPES.map((a) => a.id).sort());
    }
    for (const q of QUESTIONS) {
      const options: Readonly<Record<string, string>> = app.quiz[q.id].options;
      expect(Object.keys(options).sort()).toEqual(q.options.map((o) => o.value).sort());
    }
    expect(app.dates.months).toHaveLength(12);
    expect(app.lang).toBe(lang);
  });

  it("shows the note about the English prompt on the translated pages only", () => {
    expect(TEXTS.en.app.result.promptNote).toBe("");
    for (const lang of OTHER_LANGUAGES) expect(TEXTS[lang].app.result.promptNote).not.toBe("");
  });

  it("uses French spacing in French, and leaves addresses alone", () => {
    const bad = leaves(TEXTS.fr).filter(([path, text]) => !path.endsWith("href") && / [:;?!»]|« /.test(text));
    expect(bad).toEqual([]);
    expect(leaves(TEXTS.fr).filter(([path, text]) => path.endsWith("href") && text.includes("\u00a0"))).toEqual([]);
  });
});
