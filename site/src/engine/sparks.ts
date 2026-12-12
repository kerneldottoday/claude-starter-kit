/**
 * Sparks: small points of light on the character grid (positions in columns and rows).
 * A click throws a burst of them, the pointer leaves a trail. Pure functions, a seeded random for tests.
 */

export interface Spark {
  readonly x: number;
  readonly y: number;
  /** Columns per second. */
  readonly vx: number;
  /** Rows per second. */
  readonly vy: number;
  /** Seconds left to live, out of `span`. */
  readonly life: number;
  readonly span: number;
}

export type Rand = () => number;

/** Never more sparks than this on screen: the oldest go first. */
export const MAX_SPARKS = 140;
/** A row is about twice as tall as a column is wide: vertical speeds are halved to look round. */
const ROW_RATIO = 0.55;
const GRAVITY = 16;
const DRAG = 1.4;

/** A small deterministic random generator (mulberry32): same seed, same sequence. */
export function seeded(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Sparks thrown in every direction from one point. */
export function burst(x: number, y: number, rand: Rand, count = 30): readonly Spark[] {
  return Array.from({ length: count }, () => {
    const angle = rand() * Math.PI * 2;
    const speed = 10 + rand() * 26;
    const span = 0.55 + rand() * 0.8;
    return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed * ROW_RATIO - 4, life: span, span };
  });
}

/** One slow spark left behind by the pointer. */
export function trail(x: number, y: number, rand: Rand): Spark {
  const span = 0.35 + rand() * 0.35;
  return { x, y, vx: (rand() - 0.5) * 5, vy: (rand() - 0.5) * 3 - 1.5, life: span, span };
}

/** Moves every spark by `dt` seconds: they slow down, fall, and die. Keeps the newest MAX_SPARKS. */
export function step(sparks: readonly Spark[], dt: number): readonly Spark[] {
  const slow = Math.exp(-DRAG * dt);
  return sparks
    .map((s) => ({ ...s, x: s.x + s.vx * dt, y: s.y + s.vy * dt, vx: s.vx * slow, vy: s.vy * slow + GRAVITY * dt, life: s.life - dt }))
    .filter((s) => s.life > 0)
    .slice(-MAX_SPARKS);
}

/** The character of a spark: bright when young, a dot before it goes out. */
export function sparkChar(s: Spark): string {
  const left = s.life / s.span;
  if (left > 0.66) return "*";
  return left > 0.33 ? "+" : ".";
}
