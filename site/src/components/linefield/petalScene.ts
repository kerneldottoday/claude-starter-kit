// The "page not found" scene: a night with a moon, hills and the branch of the home page, and the crystal that catches petals.
// Drawn in grey (white = thick line), then redrawn in vertical lines by engine.ts.
import { CATCH_Y, driftX, GROUND_Y, type Falling, type Game } from "@/engine/petalGame";
import { branch, gray, rnd, sparkle } from "./scenes";

/** A short flash where something was caught or lost: `age` goes from 0 to 1. */
export interface Flash {
  readonly x: number;
  readonly caught: boolean;
  readonly age: number;
}

/** The facets of the mascot, on the same 64 x 64 grid as Mascot.tsx, with how bright each one is. */
const FACETS: readonly (readonly [readonly (readonly [number, number])[], number])[] = [
  [[[32, 3], [14, 19], [22, 21]], 0.85],
  [[[32, 3], [22, 21], [42, 21]], 1],
  [[[32, 3], [42, 21], [50, 19]], 0.7],
  [[[14, 19], [22, 21], [22, 44], [14, 46]], 0.62],
  [[[22, 21], [42, 21], [42, 44], [22, 44]], 0.9],
  [[[42, 21], [50, 19], [50, 46], [42, 44]], 0.5],
  [[[14, 46], [22, 44], [32, 61]], 0.75],
  [[[22, 44], [42, 44], [32, 61]], 0.72],
  [[[42, 44], [50, 46], [32, 61]], 0.45],
];

const OUTLINE: readonly (readonly [number, number])[] = [[32, 3], [14, 19], [14, 46], [32, 61], [50, 46], [50, 19]];

/** Size of the crystal in source pixels, and half the width it catches on, from 0 to 1. */
export const crystalSize = (w: number, h: number): number => Math.max(26, Math.min(h * 0.23, w * 0.26));
export const reachOf = (w: number, h: number): number => Math.min(0.16, (crystalSize(w, h) * 0.5 + 3) / w);

function crystal(c: CanvasRenderingContext2D, x: number, y: number, size: number, tilt: number, glad: boolean): void {
  const k = size / 64;
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(k, k);
  c.translate(-32, -32);
  // a dark rim cuts the stone out of the hills behind it
  c.beginPath();
  OUTLINE.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
  c.closePath();
  c.strokeStyle = gray(0);
  c.lineWidth = 11;
  c.lineJoin = "round";
  c.stroke();
  for (const [points, light] of FACETS) {
    c.beginPath();
    points.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
    c.closePath();
    c.fillStyle = gray(light);
    c.fill();
  }
  c.strokeStyle = gray(0);
  c.lineWidth = 5.5;
  c.lineCap = "round";
  c.beginPath();
  if (glad) {
    c.moveTo(24, 35);
    c.lineTo(27.5, 30);
    c.lineTo(31, 35);
    c.moveTo(34, 35);
    c.lineTo(37, 30);
    c.lineTo(40, 35);
  } else {
    c.moveTo(25.5, 27);
    c.lineTo(31, 32);
    c.lineTo(25.5, 37);
    c.moveTo(34.5, 37.5);
    c.lineTo(39, 37.5);
  }
  c.stroke();
  c.restore();
}

function petal(c: CanvasRenderingContext2D, f: Falling, w: number, h: number, t: number): void {
  const r = Math.max(4.5, Math.min(w, h) * 0.03);
  c.save();
  c.translate(driftX(f) * w, f.y * h);
  c.rotate(Math.sin(t * 2 + f.sway) * 0.9);
  if (f.kind === "page") {
    c.fillStyle = gray(1);
    c.fillRect(-r * 0.9, -r * 1.2, r * 1.8, r * 2.4);
    c.fillStyle = gray(0);
    for (const line of [-0.6, -0.05, 0.5]) c.fillRect(-r * 0.55, line * r, r * 1.1, Math.max(1, r * 0.2));
  } else {
    c.scale(1, 0.45 + 0.4 * Math.abs(Math.cos(t * 2.6 + f.sway)));
    c.fillStyle = gray(1);
    c.beginPath();
    c.moveTo(-r, 0);
    c.quadraticCurveTo(-r * 0.1, -r * 1.1, r, -r * 0.2);
    c.lineTo(r * 0.72, 0);
    c.lineTo(r, r * 0.2);
    c.quadraticCurveTo(-r * 0.1, r * 1.1, -r, 0);
    c.fill();
  }
  c.restore();
}

function hills(c: CanvasRenderingContext2D, w: number, h: number, base: number, height: number, seed: number, light: number): void {
  c.fillStyle = gray(light);
  c.beginPath();
  c.moveTo(0, h);
  for (let x = 0; x <= w; x += 2) {
    const u = x / w;
    c.lineTo(x, h * (base - height * (0.5 + 0.3 * Math.sin(u * 5 + seed) + 0.2 * Math.sin(u * 11 + seed * 2))));
  }
  c.lineTo(w, h);
  c.closePath();
  c.fill();
}

/** The whole picture at time t. `glad` is the crystal's smile after a catch; `dim` (0 to 1) fades the tree during a round. */
export function drawPetals(c: CanvasRenderingContext2D, w: number, h: number, t: number, game: Game, flashes: readonly Flash[], glad: boolean, dim: number): void {
  const ground = h * GROUND_Y;
  c.fillStyle = gray(0);
  c.fillRect(0, 0, w, h);

  for (let i = 0; i < 34; i++) {
    const twinkle = Math.max(0, Math.sin(t * (0.5 + rnd(i + 9)) + i * 1.7));
    if (twinkle < 0.35) continue;
    sparkle(c, rnd(i) * w, rnd(i + 40) * h * 0.6, 1.2 + twinkle * 2, 0.3 + twinkle * 0.4);
  }

  const moon = Math.min(w, h) * 0.18;
  const tall = h > w;
  const mx = w * (tall ? 0.24 : 0.16);
  const my = h * (tall ? 0.55 : 0.36);
  c.fillStyle = gray(0.34);
  c.beginPath();
  c.arc(mx, my, moon, 0, Math.PI * 2);
  c.fill();

  hills(c, w, h, 0.95, 0.15, 4.2, 0.27);
  // the tree keeps its shape on a narrow screen, and steps back while petals fall in front of it
  const k = Math.min(1, (w / h) * 0.95);
  c.save();
  c.globalAlpha = 1 - dim * 0.62;
  c.translate(w * (1 - k), ground * (1 - k));
  c.scale(k, k);
  branch(c, w, h, t, "right", Math.sin(t * 0.5) * 0.15);
  c.restore();

  c.fillStyle = gray(0);
  c.fillRect(0, ground, w, h - ground);
  c.fillStyle = gray(1);
  c.fillRect(0, ground, w, Math.max(1, h * 0.006));
  for (let i = 0; i < 40; i++) {
    c.fillStyle = gray(0.2 + rnd(i + 80) * 0.35);
    c.fillRect(rnd(i + 120) * w, ground + (0.2 + rnd(i + 160) * 0.7) * (h - ground), 3 + rnd(i) * 7, 1);
  }

  for (const f of game.falling) petal(c, f, w, h, t);

  const size = crystalSize(w, h);
  const bob = game.phase === "playing" ? 0 : Math.sin(t * 1.6) * h * 0.008;
  crystal(c, game.x * w, h * GROUND_Y - size * 0.47 + bob, size, Math.sin(t * 1.1) * 0.05, glad);

  for (const f of flashes) {
    const y = f.caught ? CATCH_Y * h - size * 0.5 : ground;
    const reach = size * (0.25 + f.age * 0.6);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      const px = f.x * w + Math.cos(a) * reach;
      const py = y + Math.sin(a) * reach * (f.caught ? 1 : 0.35);
      if (f.caught) sparkle(c, px, py, 4.5 * (1 - f.age), 1);
      else {
        c.fillStyle = gray(0.6 * (1 - f.age));
        c.fillRect(px, py, 3, 1.5);
      }
    }
  }
}
