import { fill } from "./text";
/**
 * The small game on the "page not found" screen: the crystal catches what the wind takes off the branch.
 * Pure functions, positions from 0 to 1 (x: left to right, y: top to ground), a random passed in for tests.
 */
import type { Rand } from "./sparks";

export type Phase = "ready" | "playing" | "over";
/** A petal is worth one point and must be caught; a page is rare, worth five, and costs nothing when missed. */
export type Kind = "petal" | "page";

export interface Falling {
  readonly id: number;
  readonly kind: Kind;
  /** Where it would be without wind: the drawing and the catch both use `driftX`. */
  readonly x: number;
  readonly y: number;
  readonly sway: number;
  readonly speed: number;
}

export interface Game {
  readonly phase: Phase;
  readonly time: number;
  readonly score: number;
  readonly lives: number;
  readonly x: number;
  readonly falling: readonly Falling[];
  readonly nextIn: number;
  readonly nextId: number;
}

/** What happened during one step, for the sparks and the sound-free feedback. */
export interface Hit {
  readonly x: number;
  readonly caught: boolean;
  readonly kind: Kind;
}

export const LIVES = 3;
export const POINTS: Readonly<Record<Kind, number>> = { petal: 1, page: 5 };
/** Height at which the crystal catches, and where a petal is lost. */
export const CATCH_Y = 0.84;
export const GROUND_Y = 0.93;
const PAGE_EVERY = 9;
const FIRST_IN = 0.4;
const FOLLOW = 14;

export const NEW_GAME: Game = { phase: "ready", time: 0, score: 0, lives: LIVES, x: 0.5, falling: [], nextIn: FIRST_IN, nextId: 1 };

/** Starts a fresh round, from where the crystal stands. */
export function begin(game: Game): Game {
  return { ...NEW_GAME, phase: "playing", x: game.x };
}

/** How hard it is after `time` seconds: from 0 (calm) to 1 (a gust), in about a minute. */
export function wind(time: number): number {
  return 1 - Math.exp(-time / 32);
}

/** The x of a falling thing, with its sway. Never leaves the screen. */
export function driftX(f: Falling): number {
  return Math.min(0.97, Math.max(0.03, f.x + Math.sin(f.y * 7 + f.sway) * 0.025));
}

function drop(game: Game, rand: Rand): Falling {
  const kind: Kind = game.nextId % PAGE_EVERY === 0 ? "page" : "petal";
  const speed = (0.3 + wind(game.time) * 0.4) * (0.9 + rand() * 0.2);
  return { id: game.nextId, kind, x: 0.08 + rand() * 0.84, y: 0.04, sway: rand() * Math.PI * 2, speed };
}

/**
 * One step of `dt` seconds. `aim` is where the player wants the crystal; `reach` is half its width on this screen.
 * Returns the new game and what was caught or lost.
 */
export function tick(game: Game, dt: number, aim: number, reach: number, rand: Rand): { readonly game: Game; readonly hits: readonly Hit[] } {
  const target = Math.min(0.96, Math.max(0.04, aim));
  const x = game.x + (target - game.x) * (1 - Math.exp(-FOLLOW * dt));
  if (game.phase !== "playing") return { game: { ...game, x }, hits: [] };

  const time = game.time + dt;
  const due = game.nextIn - dt <= 0;
  const moved = game.falling.map((f) => ({ ...f, y: f.y + f.speed * dt }));
  const isCaught = (f: Falling) => f.y >= CATCH_Y && f.y < GROUND_Y && Math.abs(driftX(f) - x) <= reach;
  const caught = moved.filter(isCaught);
  const lost = moved.filter((f) => f.y >= GROUND_Y);
  const still = moved.filter((f) => f.y < GROUND_Y && !isCaught(f));
  const lives = Math.max(0, game.lives - lost.filter((f) => f.kind === "petal").length);
  const hits = [...caught.map((f) => ({ x: driftX(f), caught: true, kind: f.kind })), ...lost.map((f) => ({ x: driftX(f), caught: false, kind: f.kind }))];
  const next: Game = {
    phase: lives === 0 ? "over" : "playing",
    time,
    score: game.score + caught.reduce((sum, f) => sum + POINTS[f.kind], 0),
    lives,
    x,
    falling: lives === 0 ? [] : due ? [...still, drop({ ...game, time }, rand)] : still,
    nextIn: due ? 1.25 - wind(time) * 0.7 : game.nextIn - dt,
    nextId: due ? game.nextId + 1 : game.nextId,
  };
  return { game: next, hits };
}

export const VERDICT_EN = {
  none: "The wind was faster. Try again?",
  one: "1 point. Not bad for a lost page.",
  few: "{n} points. Not bad for a lost page.",
  some: "{n} points. The branch is impressed.",
  many: "{n} points. Your setup will feel easy now.",
  /** 42 exactly. */
  answer: "42 points. The answer to everything, petals included.",
};
export type VerdictWords = Readonly<typeof VERDICT_EN>;

/** The line shown when the round ends. */
export function verdict(score: number, w: VerdictWords = VERDICT_EN): string {
  if (score === 0) return w.none;
  if (score === 1) return w.one;
  if (score === 42) return w.answer;
  if (score < 10) return fill(w.few, { n: score });
  return fill(score < 30 ? w.some : w.many, { n: score });
}
