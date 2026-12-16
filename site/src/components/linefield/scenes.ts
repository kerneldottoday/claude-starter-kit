// Grayscale pictures drawn in code (white = thick line), redrawn in vertical lines by engine.ts.
// Each scene draws into a small canvas (one pixel per line cell) at time t (seconds), with the pointer.
// Startite's own scenes: a cut gem (the mascot) and branches that grow crystals instead of leaves.

/** Pointer over the canvas, smoothed: x and y in canvas units (0..1, may go past), near = 0..1 how close to the gem. */
export interface Pointer {
  readonly x: number;
  readonly y: number;
  readonly near: number;
}
export type SceneFn = (c: CanvasRenderingContext2D, w: number, h: number, t: number, ptr: Pointer) => void;

export const REST: Pointer = { x: 0.62, y: 0.35, near: 0 };

export const rnd = (i: number): number => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const gray = (v: number): string => {
  const g = Math.round(Math.max(0, Math.min(1, v)) * 255);
  return `rgb(${g},${g},${g})`;
};

/** A slim crystal along the angle a: two long facets (lit and shaded) and a bright ridge; it glints now and then. */
function crystal(c: CanvasRenderingContext2D, x: number, y: number, a: number, len: number, id: number, t: number): void {
  const wid = len * (0.2 + rnd(id + 7) * 0.08);
  const glint = Math.max(0, Math.sin(t * 0.55 + id * 2.1) - 0.93) / 0.07;
  c.save();
  c.translate(x, y);
  c.rotate(a);
  const half = (side: 1 | -1): void => {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(len * 0.18, wid * side);
    c.lineTo(len * 0.74, wid * side);
    c.lineTo(len, 0);
    c.closePath();
  };
  half(-1);
  c.fillStyle = gray(0.7 + glint * 0.25);
  c.fill();
  half(1);
  c.fillStyle = gray(0.34 + glint * 0.3);
  c.fill();
  c.strokeStyle = gray(1);
  c.lineWidth = Math.max(1, wid * 0.2);
  c.beginPath();
  c.moveTo(len * 0.05, 0);
  c.lineTo(len * 0.97, 0);
  c.stroke();
  c.restore();
}

/** A branch growing in from one edge; the tips carry crystals. side: the edge it grows from. */
export function branch(c: CanvasRenderingContext2D, w: number, h: number, t: number, side: "left" | "right", push: number): void {
  const dir = side === "left" ? 1 : -1;
  c.lineCap = "round";
  const grow = (x: number, y: number, a: number, len: number, depth: number, id: number): void => {
    const sway = Math.sin(t * 0.7 + id) * 0.025 * (5 - depth) + push * 0.05 * (5 - depth);
    const x2 = x + Math.cos(a + sway) * len;
    const y2 = y + Math.sin(a + sway) * len;
    c.strokeStyle = gray(0.6);
    c.lineWidth = Math.max(1.2, depth * 1.1);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.stroke();
    if (depth <= 1) {
      crystal(c, x2, y2, a + sway * 2 + (rnd(id) - 0.5) * 0.5, len * (0.9 + rnd(id + 3) * 0.5), id, t);
      return;
    }
    if (depth <= 3 && rnd(id + 11) > 0.45) {
      crystal(c, (x + x2) / 2, (y + y2) / 2, a + (rnd(id + 5) > 0.5 ? 0.8 : -0.8) * dir, len * 0.45, id + 500, t);
    }
    grow(x2, y2, a - 0.42 + rnd(id) * 0.2, len * 0.74, depth - 1, id * 2 + 1);
    grow(x2, y2, a + 0.38 - rnd(id + 1) * 0.2, len * 0.7, depth - 1, id * 2 + 2);
  };
  const x0 = side === "left" ? 0 : w;
  grow(x0, h * 0.98, dir > 0 ? -0.95 : -Math.PI + 0.95, h * 0.24, 5, 1);
  grow(x0, h * 0.16, dir > 0 ? 0.35 : Math.PI - 0.35, h * 0.12, 4, 40);
}

export const crystalBranch = (side: "left" | "right"): SceneFn => (c, w, h, t) => {
  c.fillStyle = gray(0);
  c.fillRect(0, 0, w, h);
  branch(c, w, h, t, side, 0);
};

type Vec = readonly [number, number, number];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Vec, b: Vec): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec): Vec => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const center = (f: readonly Vec[]): Vec => {
  const s = f.reduce<Vec>((acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]], [0, 0, 0]);
  return [s[0] / f.length, s[1] / f.length, s[2] / f.length];
};

const SIDES = 10;
const VIEW: Vec = [0, 0, -1];

/** A brilliant cut: table on top, crown facets, a girdle, and a pavilion down to a point. Faces wind outward. */
function cutGem(size: number): readonly (readonly Vec[])[] {
  const ring = (y: number, r: number, shift: number): Vec[] =>
    Array.from({ length: SIDES }, (_, i): Vec => {
      const a = ((i + shift) / SIDES) * Math.PI * 2;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
  const table = ring(-size * 0.62, size * 0.52, 0);
  const star = ring(-size * 0.4, size * 0.8, 0.5);
  const girdle = ring(-size * 0.12, size, 0);
  const pavilion = ring(size * 0.35, size * 0.62, 0.5);
  const culet: Vec = [0, size * 1.3, 0];
  const prev = (i: number): Vec => pavilion[(i + SIDES - 1) % SIDES] as Vec;
  const faces: (readonly Vec[])[] = [[...table].reverse()];
  for (let i = 0; i < SIDES; i++) {
    const j = (i + 1) % SIDES;
    const [t0, t1, s0, g0, g1, p0] = [table[i], table[j], star[i], girdle[i], girdle[j], pavilion[i]] as Vec[];
    faces.push([t0 as Vec, s0 as Vec, t1 as Vec]);
    faces.push([t0 as Vec, g0 as Vec, s0 as Vec]);
    faces.push([s0 as Vec, g1 as Vec, t1 as Vec]);
    faces.push([s0 as Vec, g0 as Vec, g1 as Vec]);
    faces.push([g0 as Vec, p0 as Vec, g1 as Vec]);
    faces.push([g0 as Vec, prev(i), p0 as Vec]);
    faces.push([p0 as Vec, culet, g1 as Vec]);
  }
  return faces;
}

/** The mascot: the cut gem turning; it leans toward the pointer and its light comes from the pointer. */
function gem(c: CanvasRenderingContext2D, cx: number, cy: number, size: number, t: number, ptr: Pointer): void {
  const spin = t * (0.2 + ptr.near * 0.35) + (ptr.x - REST.x) * 1.4;
  const tilt = 0.34 + (ptr.y - REST.y) * 0.7;
  const turn = (p: Vec): Vec => {
    const x = p[0] * Math.cos(spin) - p[2] * Math.sin(spin);
    const z = p[0] * Math.sin(spin) + p[2] * Math.cos(spin);
    return [x, p[1] * Math.cos(tilt) - z * Math.sin(tilt), p[1] * Math.sin(tilt) + z * Math.cos(tilt)];
  };
  const light = unit([(ptr.x - 0.68) * 2.2, (ptr.y - 0.45) * 2.2 - 0.6, -1]);
  const faces = cutGem(size).map((f) => {
    const pts = f.map(turn);
    const n = unit(cross(sub(pts[1] as Vec, pts[0] as Vec), sub(pts[2] as Vec, pts[0] as Vec)));
    return { pts, n, depth: center(pts)[2] };
  });
  const path = (pts: readonly Vec[]): void => {
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(cx + p[0], cy + p[1]) : c.moveTo(cx + p[0], cy + p[1])));
    c.closePath();
  };
  // the back of the stone, seen through the front: faint edges only
  c.strokeStyle = gray(0.3);
  c.lineWidth = 1;
  faces.filter((f) => dot(f.n, VIEW) <= 0).forEach((f) => {
    path(f.pts);
    c.stroke();
  });
  const front = faces.filter((f) => dot(f.n, VIEW) > 0).sort((a, b) => b.depth - a.depth);
  const glints: Vec[] = [];
  for (const f of front) {
    const lit = Math.max(0, -dot(f.n, light));
    const glint = Math.pow(lit, 18);
    const shimmer = 0.05 * Math.sin(t * 2 + f.depth * 0.3);
    path(f.pts);
    c.fillStyle = gray(Math.min(0.8, 0.08 + lit * 0.42 + glint * 0.35 + shimmer));
    c.fill();
    c.strokeStyle = gray(1);
    c.lineWidth = Math.max(1, size * 0.02);
    c.stroke();
    if (glint > 0.55) glints.push(center(f.pts));
  }
  // a four-point sparkle where the light hits square on
  for (const g of glints.slice(0, 3)) sparkle(c, cx + g[0], cy + g[1], size * 0.16, 1);
}

export function sparkle(c: CanvasRenderingContext2D, x: number, y: number, r: number, v: number): void {
  c.fillStyle = gray(v);
  c.beginPath();
  c.moveTo(x, y - r);
  c.lineTo(x + r * 0.16, y - r * 0.16);
  c.lineTo(x + r, y);
  c.lineTo(x + r * 0.16, y + r * 0.16);
  c.lineTo(x, y + r);
  c.lineTo(x - r * 0.16, y + r * 0.16);
  c.lineTo(x - r, y);
  c.lineTo(x - r * 0.16, y - r * 0.16);
  c.closePath();
  c.fill();
}

/** Small motes around the stone that twinkle, a little brighter near the pointer. */
function motes(c: CanvasRenderingContext2D, w: number, h: number, t: number, ptr: Pointer): void {
  for (let i = 0; i < 26; i++) {
    const x = (0.3 + rnd(i) * 0.68) * w;
    const y = (0.08 + rnd(i + 40) * 0.84) * h + Math.sin(t * 0.4 + i) * h * 0.01;
    const tw = Math.max(0, Math.sin(t * (0.8 + rnd(i + 9)) + i * 1.7));
    const close = Math.max(0, 1 - Math.hypot(x / w - ptr.x, y / h - ptr.y) * 3);
    if (tw + close < 0.6) continue;
    sparkle(c, x, y, Math.min(w, h) * (0.008 + tw * 0.012 + close * 0.02), 0.5 + tw * 0.4 + close * 0.3);
  }
}

/** The hero: the gem on the right, branches of crystals from the right edge, motes around; all of it follows the pointer. */
export const heroCrystal: SceneFn = (c, w, h, t, ptr) => {
  c.fillStyle = gray(0);
  c.fillRect(0, 0, w, h);
  branch(c, w, h, t, "right", ptr.x - REST.x);
  motes(c, w, h, t, ptr);
  const size = Math.min(w * 0.21, h * 0.27) * (1 + ptr.near * 0.05);
  gem(c, w * 0.68, h * 0.45, size, t, ptr);
};

export const SCENES = {
  crystalLeft: crystalBranch("left"),
  crystalRight: crystalBranch("right"),
  heroCrystal,
} as const;
export type SceneName = keyof typeof SCENES;
