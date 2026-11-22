import { CATALOG } from "../catalog";
import { ARCHETYPES } from "../archetypes";
import { QUESTIONS, scoreQuiz, type QuizAnswers } from "../quiz";

const base: QuizAnswers = {
  os: "windows",
  plan: "pro",
  language: "en",
  goals: ["write"],
  tools: [],
  level: "new",
  caution: "careful",
  name: "",
};

describe("QUESTIONS", () => {
  it("has 8 questions max, each with a unique id", () => {
    expect(QUESTIONS.length).toBeLessThanOrEqual(8);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
  });

  it("only adds items that exist in the catalog", () => {
    const ids = new Set(CATALOG.map((i) => i.id));
    for (const q of QUESTIONS) for (const o of q.options) for (const a of o.adds) expect(ids.has(a)).toBe(true);
  });
});

describe("scoreQuiz", () => {
  it("copies the simple answers into the profile", () => {
    const p = scoreQuiz(base, CATALOG, ARCHETYPES);
    expect(p).toMatchObject({ os: "windows", plan: "pro", language: "en", level: "new", caution: "careful" });
    expect(p.name).toBeNull();
  });

  it("trims the name and keeps it when given", () => {
    expect(scoreQuiz({ ...base, name: "  Abby " }, CATALOG, ARCHETYPES).name).toBe("Abby");
  });

  it("caps the name length and strips anything that is not a letter, space, dot or dash", () => {
    const p = scoreQuiz({ ...base, name: "Ab<script>by`rm -rf`" + "x".repeat(80) }, CATALOG, ARCHETYPES);
    expect(p.name).not.toMatch(/[<>`]/);
    expect((p.name ?? "").length).toBeLessThanOrEqual(40);
  });

  it.each([
    ["write", "writer"],
    ["organize", "organizer"],
    ["website", "builder"],
    ["data", "analyst"],
    ["automate", "automator"],
  ] as const)("goal %s alone gives archetype %s", (goal, archetype) => {
    expect(scoreQuiz({ ...base, goals: [goal] }, CATALOG, ARCHETYPES).archetype).toBe(archetype);
  });

  it("breaks ties in archetype order (stable, deterministic)", () => {
    const a = scoreQuiz({ ...base, goals: ["automate", "write"] }, CATALOG, ARCHETYPES);
    const b = scoreQuiz({ ...base, goals: ["write", "automate"] }, CATALOG, ARCHETYPES);
    expect(a.archetype).toBe("writer");
    expect(b).toEqual(a);
  });

  it("defaults to organizer when no goal is chosen", () => {
    expect(scoreQuiz({ ...base, goals: [] }, CATALOG, ARCHETYPES).archetype).toBe("organizer");
  });

  it("adds the tools the person already uses", () => {
    const p = scoreQuiz({ ...base, tools: ["gmail", "notion"] }, CATALOG, ARCHETYPES);
    expect(p.picks).toEqual(expect.arrayContaining(["gmail", "notion"]));
  });

  it("rejects an unknown option value", () => {
    expect(() => scoreQuiz({ ...base, tools: ["myspace"] }, CATALOG, ARCHETYPES)).toThrow(/unknown option/);
  });
});
