import { BEFORE, CARDS, FAQ, HERO, HONEST, PROMISES } from "../content";

const allText = JSON.stringify({ BEFORE, CARDS, FAQ, HERO, HONEST, PROMISES });

describe("page content", () => {
  it("has the 6 'understand it' cards, short enough to read in 20 seconds", () => {
    expect(CARDS.map((c) => c.id)).toEqual(["memory", "claude-md", "save", "context", "limits", "modes"]);
    for (const c of CARDS) expect(c.body.length).toBeLessThanOrEqual(420);
  });

  it("answers the objections a beginner really has, help and undo included", () => {
    expect(FAQ.map((f) => f.id)).toEqual(["terminal", "no-terminal", "have-app", "safety", "privacy", "cost", "more", "comeback", "undo", "stuck"]);
  });

  it("says what you need before you start: a computer, a paid plan, some time", () => {
    expect(BEFORE.map((b) => b.id)).toEqual(["computer", "plan", "time"]);
  });

  it("links only to https pages or to our mailbox", () => {
    for (const card of [...BEFORE, ...FAQ]) {
      if (card.link) expect(card.link.href, card.id).toMatch(/^(https:\/\/|mailto:)/);
    }
  });

  it("no longer promises a time, zero jargon or that nothing leaves the folder", () => {
    expect(allText).not.toMatch(/5 minutes|no jargon/i);
    expect(allText).not.toMatch(/keep everything in one/i);
  });

  it("only promises what the engine actually does", () => {
    expect(PROMISES.length).toBeGreaterThanOrEqual(6);
    const apiKeyMentions = allText.match(/api key/gi) ?? [];
    expect(apiKeyMentions).toHaveLength(1);
    expect(HONEST.some((p) => /never asks for an API key/.test(p))).toBe(true);
    expect(allText).not.toMatch(/guarantee|100% safe|never fails/i);
  });

  it("never says the same promise twice (hero vs 'Startite will')", () => {
    const words = (t: string) => new Set(t.toLowerCase().match(/[a-z]{5,}/g) ?? []);
    for (const h of HONEST) {
      for (const p of PROMISES) {
        const shared = [...words(h)].filter((w) => words(p).has(w));
        expect(shared.length, `${h} / ${p}`).toBeLessThan(2);
      }
    }
  });

  it("has a promise and a subtitle in the hero", () => {
    expect(HERO.title.length).toBeLessThanOrEqual(60);
    expect(HERO.subtitle.length).toBeLessThanOrEqual(90);
  });
});
