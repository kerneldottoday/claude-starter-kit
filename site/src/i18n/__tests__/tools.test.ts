import { OFFICIAL } from "@/site";
import { encodeShare, isSwitch, switchHash } from "@/engine/share";
import { CATALOG } from "@/engine/catalog";
import { fill } from "@/engine/text";
import type { Shareable } from "@/engine/types";
import { frenchSpaces, translateCards } from "../build";
import { formatDay } from "../dates";
import { asLanguage, localUrl, pathOf } from "../langs";
import { parseRich } from "../rich";
import { TEXTS } from "../texts";

describe("addresses", () => {
  it("puts English at the root and the others in their folder", () => {
    expect([pathOf("en"), pathOf("en", "/legal"), pathOf("fr"), pathOf("fr", "/legal")]).toEqual(["/", "/legal", "/fr", "/fr/legal"]);
  });

  it("refuses a language it does not have", () => {
    expect(asLanguage("de")).toBe("de");
    expect(() => asLanguage("it")).toThrow("unknown language");
  });

  it("opens Anthropic's page in the reader's language, anchor included", () => {
    expect(localUrl(OFFICIAL.uninstall, "es")).toBe(OFFICIAL.uninstall.replace("/docs/en/", "/docs/es/"));
    expect(localUrl("https://claude.com/pricing", "fr")).toBe("https://claude.com/fr/pricing");
    expect(localUrl("https://claude.com/pricing", "en")).toBe("https://claude.com/pricing");
    expect(localUrl("https://github.com/x/y", "de")).toBe("https://github.com/x/y");
  });
});

describe("changing the language", () => {
  const state: Shareable = {
    os: "mac", plan: "pro", language: "en", level: "new", caution: "careful", situation: "fresh", archetypes: ["writer"], picks: ["gmail"],
  };
  const hash = encodeShare(state, CATALOG);

  it("carries the choices, and Claude follows the page", () => {
    const next = new URLSearchParams(switchHash(hash, "en", "fr").slice(4));
    expect(next.get("lang")).toBe("fr");
    expect(next.get("tools")).toBe("gmail");
    expect(next.get("profile")).toBe("writer");
  });

  it("leaves Claude's language alone when the person chose another one", () => {
    expect(switchHash(encodeShare({ ...state, language: "de" }, CATALOG), "en", "fr")).toContain("lang=de");
  });

  it("tells a change of language from a link someone sent", () => {
    expect(isSwitch(hash)).toBe(false);
    expect(isSwitch(switchHash(hash, "en", "es"))).toBe(true);
  });

  it("keeps a plain anchor", () => {
    expect(switchHash("#faq", "en", "fr")).toBe("#faq");
    expect(switchHash("", "en", "fr")).toBe("");
  });
});

describe("words", () => {
  it("writes the day the way each language does", () => {
    const day = (lang: "en" | "fr" | "es" | "de", year = false) => formatDay("2026-12-16", TEXTS[lang].app.dates, year);
    expect([day("en"), day("fr"), day("es"), day("de")]).toEqual(["16 Dec", "16 déc.", "16 dic", "16. Dez."]);
    expect(day("de", true)).toBe("16. Dez. 2026");
    expect(() => formatDay("soon", TEXTS.en.app.dates)).toThrow("invalid date");
  });

  it("refuses a sentence with a missing value", () => {
    expect(fill("{n} tools", { n: 3 })).toBe("3 tools");
    expect(() => fill("{n} tools", {})).toThrow();
  });

  it("cuts a sentence into its pieces", () => {
    expect(parseRich("Read [it](repo). **Bold** too")).toEqual([
      { text: "Read " }, { text: "it", link: "repo" }, { text: ". " }, { text: "Bold", bold: true }, { text: " too" },
    ]);
  });

  it("sets French spaces everywhere but in addresses", () => {
    expect(frenchSpaces({ a: ["Prêt ?", "« oui »"], n: 2, z: null, href: "a ?" })).toEqual({
      a: ["Prêt\u00a0?", "«\u00a0oui\u00a0»"], n: 2, z: null, href: "a ?",
    });
  });

  it("refuses a card without words, or with a link on one side only", () => {
    const card = { id: "x", title: "X", body: "x" };
    expect(() => translateCards([card], {}, "fr")).toThrow('no words for the card "x"');
    expect(() => translateCards([card], { x: ["T", "t", "link"] }, "fr")).toThrow("does not match");
  });
});
