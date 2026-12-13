// Grayscale pictures drawn in code (white = thick line), redrawn in vertical lines by engine.ts.
// Each scene draws into a small canvas (one pixel per line cell) at time t (seconds).
// Startite's own scene: a branch that grows faceted crystals instead of leaves, like the mascot.

export type SceneFn = (c: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

const rnd = (i: number): number => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const gray = (v: number): string => {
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
  const lit = (): void => {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(len * 0.18, -wid);
    c.lineTo(len * 0.74, -wid);
    c.lineTo(len, 0);
    c.closePath();
  };
  const shade = (): void => {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(len * 0.18, wid);
    c.lineTo(len * 0.74, wid);
    c.lineTo(len, 0);
    c.closePath();
  };
  lit();
  c.fillStyle = gray(0.78 + glint * 0.22);
  c.fill();
  shade();
  c.fillStyle = gray(0.42 + glint * 0.3);
  c.fill();
  c.strokeStyle = gray(1);
  c.lineWidth = Math.max(1, wid * 0.22);
  c.beginPath();
  c.moveTo(len * 0.05, 0);
  c.lineTo(len * 0.97, 0);
  c.stroke();
  c.restore();
}

/** A branch growing in from one edge; the tips carry crystals. side: the edge it grows from. */
export const crystalBranch = (side: "left" | "right"): SceneFn => (c, w, h, t) => {
  c.fillStyle = gray(0);
  c.fillRect(0, 0, w, h);
  const dir = side === "left" ? 1 : -1;
  c.lineCap = "round";
  const grow = (x: number, y: number, a: number, len: number, depth: number, id: number): void => {
    const sway = Math.sin(t * 0.7 + id) * 0.025 * (5 - depth);
    const x2 = x + Math.cos(a + sway) * len;
    const y2 = y + Math.sin(a + sway) * len;
    c.strokeStyle = gray(0.5);
    c.lineWidth = Math.max(1, depth * 0.8);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.stroke();
    if (depth <= 1) {
      crystal(c, x2, y2, a + sway * 2 + (rnd(id) - 0.5) * 0.5, len * (0.9 + rnd(id + 3) * 0.5), id, t);
      return;
    }
    // a small crystal on the side of the larger stems
    if (depth <= 3 && rnd(id + 11) > 0.45) {
      const mx = (x + x2) / 2;
      const my = (y + y2) / 2;
      crystal(c, mx, my, a + (rnd(id + 5) > 0.5 ? 0.8 : -0.8) * dir, len * 0.45, id + 500, t);
    }
    grow(x2, y2, a - 0.42 + rnd(id) * 0.2, len * 0.74, depth - 1, id * 2 + 1);
    grow(x2, y2, a + 0.38 - rnd(id + 1) * 0.2, len * 0.7, depth - 1, id * 2 + 2);
  };
  const x0 = side === "left" ? 0 : w;
  const up = dir > 0 ? -0.95 : -Math.PI + 0.95;
  grow(x0, h * 0.98, up, h * 0.24, 5, 1);
  grow(x0, h * 0.42, dir > 0 ? -0.25 : -Math.PI + 0.25, h * 0.16, 4, 40);
};

type Vec = readonly [number, number, number];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const LIGHT = unit([-0.5, -0.7, 0.6]);
const SIDES = 7;

/** The mascot: a faceted gem (two pyramids on a ring) turning slowly; each facet lit by its angle, edges bright. */
function gem(c: CanvasRenderingContext2D, cx: number, cy: number, size: number, t: number): void {
  const spin = t * 0.22;
  const tilt = 0.32;
  const turn = (p: Vec): Vec => {
    const x = p[0] * Math.cos(spin) - p[2] * Math.sin(spin);
    const z = p[0] * Math.sin(spin) + p[2] * Math.cos(spin);
    const y = p[1] * Math.cos(tilt) - z * Math.sin(tilt);
    return [x, y, p[1] * Math.sin(tilt) + z * Math.cos(tilt)];
  };
  const top = turn([0, -size * 1.05, 0]);
  const bottom = turn([0, size * 1.25, 0]);
  const ring = Array.from({ length: SIDES }, (_, i): Vec => {
    const a = (i / SIDES) * Math.PI * 2;
    const r = size * (0.78 + (i % 2) * 0.08);
    return turn([Math.cos(a) * r, -size * 0.12, Math.sin(a) * r]);
  });
  const faces = ring.flatMap((p, i) => {
    const q = ring[(i + 1) % SIDES] as Vec;
    return [
      [top, p, q],
      [p, bottom, q],
    ] as const;
  });
  const shown = faces
    .map((f) => {
      const n = unit(cross(sub(f[1], f[0]), sub(f[2], f[0])));
      const depth = (f[0][2] + f[1][2] + f[2][2]) / 3;
      return { f, n, depth };
    })
    .filter((x) => x.n[2] < 0)
    .sort((a, b) => b.depth - a.depth);
  for (const { f, n } of shown) {
    const lit = Math.max(0, -(n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]));
    const glint = Math.pow(lit, 24);
    c.fillStyle = gray(Math.min(0.8, 0.16 + lit * 0.52 + glint * 0.2));
    c.beginPath();
    c.moveTo(cx + f[0][0], cy + f[0][1]);
    c.lineTo(cx + f[1][0], cy + f[1][1]);
    c.lineTo(cx + f[2][0], cy + f[2][1]);
    c.closePath();
    c.fill();
    c.strokeStyle = gray(0.95);
    c.lineWidth = Math.max(1, size * 0.018);
    c.stroke();
  }
}

/** The hero: the gem on the right, branches of small crystals growing in from the right edge, top and bottom. */
export const heroCrystal: SceneFn = (c, w, h, t) => {
  crystalBranch("right")(c, w, h, t);
  const size = Math.min(w * 0.25, h * 0.29);
  gem(c, w * 0.64, h * 0.47, size, t);
};

export const SCENES = {
  crystalLeft: crystalBranch("left"),
  crystalRight: crystalBranch("right"),
  heroCrystal,
} as const;
export type SceneName = keyof typeof SCENES;
