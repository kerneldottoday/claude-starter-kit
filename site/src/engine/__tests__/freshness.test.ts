import { CATALOG } from "../catalog";
import { checkSpan, staleItems } from "../freshness";
import { MEMORY_IMPORT_PROMPT } from "../memoryPrompt";

describe("staleItems", () => {
  it("every catalog entry is verified and fresh (90 days) as of the last check", () => {
    expect(staleItems(CATALOG, "2026-12-09", 90)).toEqual([]);
  });

  it("flags entries older than maxDays", () => {
    expect(staleItems(CATALOG, "2027-06-01", 90)).toEqual(CATALOG.map((i) => i.id));
  });

  it("flags entries that were never verified", () => {
    const [first] = CATALOG;
    if (!first) throw new Error("empty catalog");
    expect(staleItems([{ ...first, verifiedAt: null }], "2026-11-22", 90)).toEqual([first.id]);
  });

  it("rejects a malformed date", () => {
    expect(() => staleItems(CATALOG, "22/11/2026", 90)).toThrow(/invalid date/);
  });
});

describe("checkSpan", () => {
  it("gives the oldest and the latest check, so the page never shows only the flattering date", () => {
    const span = checkSpan(CATALOG);
    const dates = CATALOG.flatMap((i) => (i.verifiedAt ? [i.verifiedAt] : [])).sort();
    expect(span).toEqual({ oldest: dates[0], latest: dates.at(-1) });
    expect((span?.oldest ?? "") <= (span?.latest ?? "")).toBe(true);
  });

  it("is null when nothing was ever verified", () => {
    expect(checkSpan(CATALOG.map((i) => ({ ...i, verifiedAt: null })))).toBeNull();
  });
});

describe("MEMORY_IMPORT_PROMPT", () => {
  it("asks for the profile headings and protects private data", () => {
    for (const h of ["## About me", "## Work", "## Projects", "## How I like answers", "## Things to avoid"]) {
      expect(MEMORY_IMPORT_PROMPT).toContain(h);
    }
    expect(MEMORY_IMPORT_PROMPT).toMatch(/Do not include passwords, financial details or health information/);
  });
});
