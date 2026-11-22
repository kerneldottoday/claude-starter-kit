import { CATALOG } from "../catalog";
import { staleItems } from "../freshness";
import { MEMORY_IMPORT_PROMPT } from "../memoryPrompt";

describe("staleItems", () => {
  it("every catalog entry is verified and fresh (90 days) as of the last check", () => {
    expect(staleItems(CATALOG, "2026-11-22", 90)).toEqual([]);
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

describe("MEMORY_IMPORT_PROMPT", () => {
  it("asks for the profile headings and protects private data", () => {
    for (const h of ["## About me", "## Work", "## Projects", "## How I like answers", "## Things to avoid"]) {
      expect(MEMORY_IMPORT_PROMPT).toContain(h);
    }
    expect(MEMORY_IMPORT_PROMPT).toMatch(/Do not include passwords, financial details or health information/);
  });
});
