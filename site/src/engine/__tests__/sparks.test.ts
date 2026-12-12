import { describe, expect, it } from "vitest";
import { MAX_SPARKS, burst, seeded, sparkChar, step, trail } from "../sparks";

describe("sparks", () => {
  it("gives the same sequence for the same seed, between 0 and 1", () => {
    const a = seeded(42);
    const b = seeded(42);
    const values = Array.from({ length: 50 }, () => a());
    expect(values).toEqual(Array.from({ length: 50 }, () => b()));
    expect(values.every((v) => v >= 0 && v < 1)).toBe(true);
    expect(new Set(values).size).toBeGreaterThan(40);
  });

  it("throws a burst from one point, in every direction", () => {
    const sparks = burst(30, 15, seeded(1), 40);
    expect(sparks).toHaveLength(40);
    expect(sparks.every((s) => s.x === 30 && s.y === 15 && s.life === s.span)).toBe(true);
    expect(sparks.some((s) => s.vx > 0)).toBe(true);
    expect(sparks.some((s) => s.vx < 0)).toBe(true);
    expect(burst(0, 0, seeded(1))).toHaveLength(30);
  });

  it("leaves a slow, short-lived spark behind the pointer", () => {
    const s = trail(10, 5, seeded(7));
    expect(s.x).toBe(10);
    expect(Math.abs(s.vx)).toBeLessThanOrEqual(2.5);
    expect(s.span).toBeLessThanOrEqual(0.7);
  });

  it("moves sparks, makes them fall, and removes the dead ones", () => {
    const [one] = step([{ x: 0, y: 0, vx: 10, vy: 0, life: 1, span: 1 }], 0.1);
    expect(one?.x).toBeCloseTo(1);
    expect(one?.vy).toBeGreaterThan(0);
    expect(one?.vx).toBeLessThan(10);
    expect(one?.life).toBeCloseTo(0.9);
    expect(step([{ x: 0, y: 0, vx: 0, vy: 0, life: 0.05, span: 1 }], 0.1)).toHaveLength(0);
  });

  it("does not change the list it is given", () => {
    const before = burst(5, 5, seeded(2), 3);
    const copy = structuredClone(before);
    step(before, 0.2);
    expect(before).toEqual(copy);
  });

  it("keeps only the newest sparks past the limit", () => {
    const many = Array.from({ length: MAX_SPARKS + 20 }, (_, i) => ({ x: i, y: 0, vx: 0, vy: 0, life: 5, span: 5 }));
    const kept = step(many, 0.01);
    expect(kept).toHaveLength(MAX_SPARKS);
    expect(kept[0]?.x).toBe(20);
  });

  it("fades a spark from a star to a dot", () => {
    const at = (life: number) => sparkChar({ x: 0, y: 0, vx: 0, vy: 0, life, span: 1 });
    expect([at(0.9), at(0.5), at(0.1)]).toEqual(["*", "+", "."]);
  });
});
