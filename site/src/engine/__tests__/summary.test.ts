import { CATALOG } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { applyArchetype } from "../selection";
import { planSummary } from "../summary";
import type { Profile } from "../types";

const base: Profile = {
  os: "windows",
  plan: "pro",
  language: "en",
  level: "new",
  caution: "careful",
  archetype: "builder",
  picks: applyArchetype(CATALOG, ARCHETYPES, "builder"),
  name: null,
};

describe("planSummary", () => {
  it("starts with the permission mode and ends with the first save", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES);
    expect(s[0]).toMatch(/Shift\+Tab/);
    expect(s.at(-1)).toMatch(/first save/);
  });

  it("lists every tool that has something to set up, with the account it needs", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES).join("\n");
    expect(s).toContain("Sets up GitHub (needs: GitHub (free))");
    expect(s).toContain("Sets up Vercel");
    expect(s).not.toContain("Sets up Web research");
  });

  it("uses a plain sentence for the essentials, not their catalog name", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES).join(" | ");
    expect(s).toContain("Asks for your ChatGPT memory (or you skip it)");
    expect(s).toContain("Has you paste one line for your status bar");
    expect(s).not.toContain("Sets up Bring your ChatGPT memory");
  });

  it("relaxed profiles get the auto mode explanation instead", () => {
    expect(planSummary({ ...base, caution: "relaxed" }, CATALOG, ARCHETYPES)[0]).toMatch(/auto mode/);
  });

  it("names the first mission of the archetype", () => {
    expect(planSummary(base, CATALOG, ARCHETYPES).join("\n")).toContain("My first website, online with a real link");
  });
});
