import { ARCHETYPES } from "../archetypes";
import { isLate, KONAMI, konamiStep, magicWord, tipsTheScale, typeKey } from "../eggs";
import { burstPetals, glyphAt, gustPetals, rainDrops, stepPetals, stepRain } from "../fx";
import { VERDICT_EN, verdict } from "../petalGame";
import { seeded } from "../sparks";

const type = (keys: string): string => [...keys].reduce(typeKey, "");
const code = (keys: readonly string[]): number => keys.reduce(konamiStep, 0);

describe("words typed on the page", () => {
  it.each([["save", "save"], ["RESUME", "resume"], ["/clear", "clear"], ["clear", "clear"], ["xxsave", "save"]])("hears %s", (keys, word) => {
    expect(magicWord(type(keys))).toBe(word);
  });

  it("hears nothing in other words, or across a space", () => {
    for (const keys of ["", "sav", "saved", "sa ve", "cle/ar", "hello"]) expect(magicWord(type(keys)), keys).toBeNull();
  });

  it("is not disturbed by Shift, and never keeps more than a few letters", () => {
    expect(typeKey("sav", "Shift")).toBe("sav");
    expect(type("a long sentence somebody types").length).toBeLessThanOrEqual(6);
  });
});

describe("the old code", () => {
  it("opens with the right keys only, small or capital", () => {
    expect(code(KONAMI)).toBe(KONAMI.length);
    expect(code([...KONAMI.slice(0, 8), "B", "A"])).toBe(KONAMI.length);
    expect(code([...KONAMI.slice(0, 8), "Shift", "B", "A"])).toBe(KONAMI.length);
    expect(code([...KONAMI.slice(0, 8), "a", "b"])).toBeLessThan(KONAMI.length);
  });

  it("forgives one arrow up too many, and starts again after a mistake", () => {
    expect(code(["ArrowUp", ...KONAMI])).toBe(KONAMI.length);
    expect(code(["ArrowUp", "ArrowUp", "ArrowDown", "x", ...KONAMI])).toBe(KONAMI.length);
    expect(code(["ArrowUp", "ArrowUp", "ArrowDown", "ArrowUp"])).toBe(1);
  });
});

describe("the moods of the crystal", () => {
  it("is tired from midnight to five", () => {
    expect([23, 0, 4, 5, 12].map(isLate)).toEqual([false, true, true, false, false]);
  });

  it("complains once, when the boxes go over four out of five", () => {
    const complaints = Array.from({ length: 41 }, (_, before) => tipsTheScale(before, 41)).filter(Boolean);
    expect(complaints).toHaveLength(1);
    expect(tipsTheScale(32, 41)).toBe(true);
  });

  it("knows the answer, at 42 exactly", () => {
    expect(verdict(42)).toBe(VERDICT_EN.answer);
    expect(verdict(41)).toContain("41");
    expect(verdict(43)).toContain("43");
  });
});

describe("what flies over the page", () => {
  it("throws petals up, then lets them fall and go", () => {
    const start = burstPetals(100, 500, seeded(1));
    expect(start.every((p) => p.vy < 0)).toBe(true);
    const later = Array.from({ length: 60 }).reduce<ReturnType<typeof burstPetals>>((ps) => stepPetals(ps, 1 / 60, 1), start);
    expect(later.every((p) => p.vy > start[0]!.vy)).toBe(true);
    expect(stepPetals(start, 3, 1)).toEqual([]);
  });

  it("blows the gust from one side of the screen to the other", () => {
    const start = gustPetals(1000, 800, seeded(2));
    expect(start.every((p) => p.x <= 0 && p.vx > 1000)).toBe(true);
    expect(stepPetals(start, 0.1, 0)[0]?.vx).toBe(start[0]?.vx);
  });

  it("rains from above, with the same character at the same place", () => {
    const drops = rainDrops(30, seeded(3));
    expect(drops).toHaveLength(30);
    expect(drops.every((d) => d.head <= 0)).toBe(true);
    expect(stepRain(drops, 1).every((d, i) => d.head > (drops[i]?.head ?? 0))).toBe(true);
    for (const row of [-9, 0, 40]) expect(glyphAt(7, row)).toBe(glyphAt(7, row));
    expect(glyphAt(7, -9)).toHaveLength(1);
  });
});

describe("Neo", () => {
  it("is the last profile, and only lights tools that teach how things work", () => {
    const neo = ARCHETYPES.at(-1);
    expect(neo?.id).toBe("neo");
    expect(neo?.picks).toEqual(["show-me", "teach", "skill-maker"]);
  });
});
