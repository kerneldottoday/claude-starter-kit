import { CATALOG } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { initialPicks } from "../selection";
import { QUESTIONS, sanitizeName, scoreQuiz, type QuizAnswers } from "../quiz";

const base: QuizAnswers = { goals: ["write"], tools: [] };
const score = (answers: QuizAnswers) => scoreQuiz(answers, CATALOG, ARCHETYPES, "windows");

describe("QUESTIONS", () => {
  it("only asks what step 1 of the page does not: two questions", () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual(["goals", "tools"]);
  });

  it("only adds items that exist in the catalog", () => {
    const ids = new Set(CATALOG.map((i) => i.id));
    for (const q of QUESTIONS) for (const o of q.options) for (const a of o.adds) expect(ids.has(a)).toBe(true);
  });
});

describe("sanitizeName", () => {
  it("trims the name and keeps it when given", () => {
    expect(sanitizeName("  Sam ")).toBe("Sam");
  });

  it("is null when empty", () => {
    expect(sanitizeName("   ")).toBeNull();
  });

  it("caps the length and strips anything that is not a letter, space, dot or dash", () => {
    const name = sanitizeName("Ab<script>by`rm -rf`" + "x".repeat(80));
    expect(name).not.toMatch(/[<>`]/);
    expect((name ?? "").length).toBeLessThanOrEqual(40);
  });
});

describe("scoreQuiz", () => {
  it.each([
    ["write", "writer"],
    ["organize", "organizer"],
    ["website", "builder"],
    ["data", "analyst"],
    ["automate", "automator"],
    ["create", "creator"],
    ["market", "marketer"],
    ["learn", "student"],
  ] as const)("goal %s alone gives archetype %s", (goal, archetype) => {
    expect(score({ ...base, goals: [goal] }).archetypes).toEqual([archetype]);
  });

  it("lights every profile that got an answer, and their boxes add up", () => {
    const both = score({ goals: ["market", "create"], tools: [] });
    expect(both.archetypes).toEqual(["marketer", "creator"]);
    expect(both.picks).toEqual(expect.arrayContaining(["documents", "web-research", "web-design", "posters"]));
    expect(both.picks).not.toContain("canva");
  });

  it("lights three profiles at most: the most voted, then the order of the list", () => {
    const all = score({ goals: QUESTIONS[0]?.options.map((o) => o.value) ?? [], tools: [] });
    expect(all.archetypes).toEqual(["writer", "organizer", "builder"]);
  });

  it("gives the same profiles whatever the order of the answers", () => {
    const a = score({ ...base, goals: ["automate", "write"] });
    const b = score({ ...base, goals: ["write", "automate"] });
    expect(a.archetypes).toEqual(["writer", "automator"]);
    expect(b).toEqual(a);
  });

  it("defaults to organizer when no goal is chosen", () => {
    expect(score({ goals: [], tools: [] }).archetypes).toEqual(["organizer"]);
  });

  it("adds the services the person says they use", () => {
    expect(score({ ...base, tools: ["gmail", "notion"] }).picks).toEqual(expect.arrayContaining(["gmail", "notion"]));
  });

  it("never ticks a mail, calendar or notes service the person did not name", () => {
    const outlookOnly = score({ goals: ["organize"], tools: ["microsoft-365"] });
    expect(outlookOnly.archetypes).toEqual(["organizer"]);
    expect(outlookOnly.picks).toContain("microsoft-365");
    for (const id of ["gmail", "google-calendar", "google-drive", "notion"]) expect(outlookOnly.picks).not.toContain(id);
  });

  it("an organizer who names nothing gets the essentials only", () => {
    expect(score({ goals: ["organize"], tools: [] }).picks).toEqual(initialPicks(CATALOG));
  });

  it("keeps the tools a goal needs even if the person has no account yet", () => {
    expect(score({ goals: ["website"], tools: [] }).picks).toEqual(expect.arrayContaining(["github", "vercel"]));
  });

  it("never ticks a community tool, whatever the answers", () => {
    const all = score({ goals: QUESTIONS[0]?.options.map((o) => o.value) ?? [], tools: [] });
    for (const id of ["marketing", "scrapling"]) expect(all.picks).not.toContain(id);
  });

  it("rejects an unknown option value", () => {
    expect(() => score({ ...base, tools: ["myspace"] })).toThrow(/unknown option/);
  });
});
