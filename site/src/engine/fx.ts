import type { Rand } from "./sparks";

/**
 * What flies over the page for two seconds: petals when a prompt is copied, a gust for /clear, pink characters for someone who knows the terminal.
 * Positions in pixels, speeds in pixels per second. Pure functions, a random passed in for tests; components/fx.ts draws them.
 */
export interface Petal {
  readonly x: number;
  readonly y: number;
  readonly vx: number;
  readonly vy: number;
  readonly angle: number;
  readonly spin: number;
  readonly size: number;
  /** Which pink, from 0 to 1. */
  readonly tone: number;
  /** Seconds left to live, out of `span`. */
  readonly life: number;
  readonly span: number;
}

const FALL = 520;
const AIR = 1.5;

function petal(x: number, y: number, vx: number, vy: number, span: number, rand: Rand): Petal {
  return { x, y, vx, vy, angle: rand() * Math.PI * 2, spin: (rand() - 0.5) * 9, size: 5 + rand() * 7, tone: rand(), life: span, span };
}

/** Thrown up and around from one point, like confetti. */
export function burstPetals(x: number, y: number, rand: Rand, count = 44): readonly Petal[] {
  return Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (rand() - 0.5) * 2.4;
    const speed = 260 + rand() * 420;
    return petal(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 1.3 + rand() * 0.9, rand);
  });
}

/** Comes in from the left and crosses the whole screen. */
export function gustPetals(width: number, height: number, rand: Rand, count = 80): readonly Petal[] {
  return Array.from({ length: count }, () =>
    petal(-rand() * width * 0.5, rand() * height * 0.9, width * (1.6 + rand() * 1.4), (rand() - 0.6) * 260, 1.1 + rand() * 0.7, rand));
}

/** `weight` 1 = they fall and slow down; 0 = the wind carries them straight. */
export function stepPetals(petals: readonly Petal[], dt: number, weight: number): readonly Petal[] {
  const slow = Math.exp(-AIR * weight * dt);
  return petals
    .map((p) => ({
      ...p,
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt,
      vx: p.vx * slow,
      vy: p.vy * slow + FALL * weight * dt,
      angle: p.angle + p.spin * dt,
      life: p.life - dt,
    }))
    .filter((p) => p.life > 0);
}

/** One falling column of characters: `head` is the row of its first one. */
export interface Drop {
  readonly column: number;
  readonly head: number;
  /** Rows per second. */
  readonly speed: number;
}

/** The crystal's own characters, the ones of a prompt, and the words to remember. */
const GLYPHS = ".:-=+*#%@<>_/\\{}01saveresumeclear";
export const TAIL = 16;

export function rainDrops(columns: number, rand: Rand): readonly Drop[] {
  return Array.from({ length: columns }, (_, column) => ({ column, head: -rand() * 22, speed: 26 + rand() * 26 }));
}

export function stepRain(drops: readonly Drop[], dt: number): readonly Drop[] {
  return drops.map((d) => ({ ...d, head: d.head + d.speed * dt }));
}

/** The character of a cell: always the same one at the same place, so the rain falls instead of flickering. */
export function glyphAt(column: number, row: number): string {
  return GLYPHS[Math.abs(column * 31 + row * 17 + ((column * row) % 7)) % GLYPHS.length] ?? ".";
}
