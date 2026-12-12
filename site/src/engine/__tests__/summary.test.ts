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
  situation: "fresh",
  archetypes: ["builder"],
  picks: applyArchetype(CATALOG, ARCHETYPES, "builder"),
  name: null,
};

const organizer: Profile = { ...base, archetypes: ["organizer"], picks: applyArchetype(CATALOG, ARCHETYPES, "organizer") };

describe("planSummary", () => {
  it("starts with the permission mode and ends with the line to come back", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES);
    expect(s[0]).toMatch(/Shift\+Tab/);
    expect(s.at(-1)).toMatch(/come back another day/);
  });

  it("does the first save before any outside tool, like the prompt", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES);
    const save = s.findIndex((l) => /first save/.test(l));
    expect(save).toBeGreaterThan(0);
    expect(s.findIndex((l) => l.includes("ChatGPT memory"))).toBeLessThan(save);
    for (const tool of ["status bar", "Sets up GitHub", "Sets up Vercel"]) {
      expect(s.findIndex((l) => l.includes(tool)), tool).toBeGreaterThan(save);
    }
  });

  it("lists every tool that has something to set up, with the account it needs", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES).join("\n");
    expect(s).toContain("Sets up GitHub (needs: GitHub (free))");
    expect(s).toContain("Sets up Vercel");
    expect(s).not.toContain("Sets up Web research");
  });

  it("groups the connectors in one line, with each account named once", () => {
    const s = planSummary(organizer, CATALOG, ARCHETYPES);
    const lines = s.filter((l) => l.startsWith("Connects "));
    expect(lines).toEqual(["Connects Gmail, Google Calendar and Google Drive in one trip to your browser (needs: Google)"]);
    expect(s.join("\n")).toContain("Sets up Notion (needs: Notion)");
  });

  it("names a connector the way the person ticked it, not the way claude.ai lists it", () => {
    const outlook: Profile = { ...organizer, picks: [...organizer.picks.filter((p) => !p.startsWith("g")), "microsoft-365"] };
    const s = planSummary(outlook, CATALOG, ARCHETYPES);
    expect(s).toContain("Connects Outlook & OneDrive in one trip to your browser (needs: Microsoft)");
  });

  it("uses a plain sentence for the essentials, not their catalog name", () => {
    const s = planSummary(base, CATALOG, ARCHETYPES).join(" | ");
    expect(s).toContain("Asks for your ChatGPT memory (or you skip it)");
    expect(s).toContain("Sets up your status bar itself: you only say yes when a box asks");
    expect(s).not.toContain("Sets up Bring your ChatGPT memory");
  });

  it("relaxed profiles get the auto mode explanation instead", () => {
    expect(planSummary({ ...base, caution: "relaxed" }, CATALOG, ARCHETYPES)[0]).toMatch(/auto mode/);
  });

  it("names the first mission of the archetype", () => {
    expect(planSummary(base, CATALOG, ARCHETYPES).join("\n")).toContain("My first website, online with a real link");
  });
});
