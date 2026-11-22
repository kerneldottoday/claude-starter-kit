import { CARDS, FAQ, HERO, PROMISES } from "../content";

const allText = JSON.stringify({ CARDS, FAQ, HERO, PROMISES });

describe("page content", () => {
  it("has the 6 'understand it' cards, short enough to read in 20 seconds", () => {
    expect(CARDS.map((c) => c.id)).toEqual(["memory", "claude-md", "save", "context", "limits", "modes"]);
    for (const c of CARDS) expect(c.body.length).toBeLessThanOrEqual(420);
  });

  it("answers the 3 objections", () => {
    expect(FAQ.map((f) => f.id)).toEqual(["terminal", "safety", "cost"]);
  });

  it("only promises what the engine actually does", () => {
    expect(PROMISES.length).toBeGreaterThanOrEqual(6);
    const apiKeyMentions = allText.match(/api key/gi) ?? [];
    expect(apiKeyMentions).toHaveLength(1);
    expect(PROMISES.some((p) => /^never ask you for an API key/.test(p))).toBe(true);
    expect(allText).not.toMatch(/guarantee|100% safe|never fails/i);
  });

  it("has a promise and a subtitle in the hero", () => {
    expect(HERO.title.length).toBeLessThanOrEqual(60);
    expect(HERO.subtitle.length).toBeLessThanOrEqual(90);
  });
});
