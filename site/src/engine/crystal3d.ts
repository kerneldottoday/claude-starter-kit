import { sparkChar, type Spark } from "./sparks";

/**
 * The Startite crystal in real 3D, drawn with text characters.
 * For each character cell a ray goes straight into the scene; the facet it meets gives the character
 * (dark to bright), like the classic spinning ASCII donut. Four layers come out, to be coloured apart:
 * the body (grey shading), the edges between facets (light), the glow (white: highlights, orbiting
 * sparkles, sparks) and the face (pink). Pure: one scene in, four strings out.
 */

export const COLS = 54;
export const ROWS = 34;

/** Width of a character cell over its height (Geist Mono 0.6em wide, line-height 1.04). */
const CELL = 0.577;
/** World units per row; the crystal is 3.5 tall, so it leaves a little air above and below. */
const ROW_STEP = 3.95 / ROWS;
const COL_STEP = ROW_STEP * CELL;
const CX = (COLS - 1) / 2;
const CY = (ROWS - 1) / 2;

/** The crystal: a six-sided prism with a point at each end (same outline as the logo). */
const APOTHEM = 0.82;
const BODY = 0.75;
const TIP = 1.75;

/** Dark to bright: the light is a lamp close by, so each facet fades from one character to the next. */
const RAMP = ".:-=+*#%@";
/** From this brightness up, the cell goes to the glow layer, with these characters as it gets brighter. */
const GLOW_FROM = 0.8;
const GLOW_RAMP = "*#%@";

export type Mood = "idle" | "happy" | "dizzy" | "asleep" | "startled";
/** The face for each mood: with its cursor on, then off. */
const FACES: Readonly<Record<Mood, readonly [string, string]>> = {
  idle: [">_", "> "],
  happy: ["^_^", "^_^"],
  dizzy: ["@_@", "@_@"],
  asleep: ["-_-", "-_-"],
  startled: ["O_O", "O_O"],
};

export interface Scene {
  /** Turn around the vertical axis, in radians. */
  readonly yaw: number;
  /** Lean toward or away from the viewer, in radians. */
  readonly pitch: number;
  /** How far the crystal floats above its centre, in rows. */
  readonly bob: number;
  /** Where the face looks: columns (-2..2) and rows (-1..1) off centre. */
  readonly lookX: number;
  readonly lookY: number;
  readonly mood: Mood;
  readonly cursorOn: boolean;
  /** Seconds since the start: drives the orbiting sparkles. */
  readonly time: number;
  readonly sparks: readonly Spark[];
}

export interface Layers {
  readonly body: string;
  readonly edges: string;
  readonly glow: string;
  readonly face: string;
}

/** What is shown with no animation: a three-quarter view, the face looking at you. */
export const STILL: Scene = { yaw: 0.42, pitch: -0.22, bob: 0, lookX: 0, lookY: 0, mood: "idle", cursorOn: true, time: 0, sparks: [] };

/** A facet: every point p inside the crystal has n·p ≤ d. */
interface Plane {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly d: number;
}

function buildPlanes(): readonly Plane[] {
  const rise = TIP - BODY;
  const len = Math.hypot(rise, APOTHEM);
  return Array.from({ length: 6 }, (_, k) => {
    const a = (k * Math.PI) / 3;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const tip = { x: (cx * rise) / len, z: (cz * rise) / len, d: (APOTHEM * TIP) / len };
    return [
      { x: cx, y: 0, z: cz, d: APOTHEM },
      { ...tip, y: APOTHEM / len },
      { ...tip, y: -APOTHEM / len },
    ];
  }).flat();
}

const MODEL = buildPlanes();

function normalize(x: number, y: number, z: number): Plane {
  const len = Math.hypot(x, y, z);
  return { x: x / len, y: y / len, z: z / len, d: 0 };
}

/** A lamp up on the left, in front of the crystal. The viewer looks along +z. */
const LAMP = { x: -2.6, y: 3.2, z: -4.2 };

function dot(a: Plane, b: Plane): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

/** Turns a point or a facet: first around the vertical axis, then leaning. */
function turn(p: Plane, yaw: number, pitch: number): Plane {
  const x = p.x * Math.cos(yaw) + p.z * Math.sin(yaw);
  const z1 = -p.x * Math.sin(yaw) + p.z * Math.cos(yaw);
  return { x, y: p.y * Math.cos(pitch) - z1 * Math.sin(pitch), z: p.y * Math.sin(pitch) + z1 * Math.cos(pitch), d: p.d };
}

interface Hit {
  /** Which facet the ray enters by (its place in the list), and the facet itself. */
  readonly id: number;
  readonly front: Plane;
  readonly back: Plane;
  readonly near: number;
  readonly far: number;
}

/** Where a ray going straight in at (x, y) enters and leaves the crystal, or null if it misses. */
function cast(planes: readonly Plane[], x: number, y: number): Hit | null {
  let near = -Infinity;
  let far = Infinity;
  let id = -1;
  let back: Plane | null = null;
  for (const [i, p] of planes.entries()) {
    const reach = p.d - p.x * x - p.y * y;
    if (Math.abs(p.z) < 1e-9) {
      if (reach < 0) return null;
      continue;
    }
    const t = reach / p.z;
    if (p.z < 0 && t > near) {
      near = t;
      id = i;
    } else if (p.z > 0 && t < far) {
      far = t;
      back = p;
    }
  }
  const front = planes[id];
  return front && back && near <= far ? { id, front, back, near, far } : null;
}

/** Brightness 0..1+ at the point (x, y) of a facet: the lamp on it, a hint of the back facet seen through, thin edges darker, one sharp glint. */
function shade(hit: Hit, x: number, y: number): number {
  const toLamp = normalize(LAMP.x - x, LAMP.y - y, LAMP.z - hit.near);
  const lit = Math.max(0, dot(hit.front, toLamp));
  const through = Math.abs(hit.back.x * 0.6 + hit.back.y * 0.8);
  const thick = Math.min(1, (hit.far - hit.near) / 1.2);
  const glint = Math.max(0, dot(hit.front, normalize(toLamp.x, toLamp.y, toLamp.z - 1))) ** 40;
  return (0.08 + 0.55 * lit + 0.18 * through) * (0.7 + 0.3 * thick) + 0.75 * glint;
}

type Grid = string[][];

function blank(): Grid {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => " "));
}

function put(grid: Grid, row: number, col: number, ch: string): void {
  const line = grid[row];
  if (line && col >= 0 && col < COLS) line[col] = ch;
}

function join(grid: Grid): string {
  return grid.map((line) => line.join("")).join("\n");
}

/** What the rays found, cell by cell: the facet (-1 for none), how deep its surface is, how bright. */
interface Cells {
  readonly ids: readonly number[];
  readonly depth: readonly number[];
  readonly light: readonly number[];
}

function castAll(scene: Scene): Cells {
  const planes = MODEL.map((p) => turn(p, scene.yaw, scene.pitch));
  const ids: number[] = [];
  const depth: number[] = [];
  const light: number[] = [];
  for (let row = 0; row < ROWS; row++) {
    const y = (CY - row - scene.bob) * ROW_STEP;
    for (let col = 0; col < COLS; col++) {
      const x = (col - CX) * COL_STEP;
      const hit = cast(planes, x, y);
      ids.push(hit ? hit.id : -1);
      depth.push(hit ? hit.near : Infinity);
      light.push(hit ? shade(hit, x, y) : 0);
    }
  }
  return { ids, depth, light };
}

/**
 * The stroke for a cell that sits on the line between two facets (or on the outline), or null inside a facet.
 * It looks at which neighbours belong to another facet: right and below draw the line, the others give its slant.
 */
function edgeChar(ids: readonly number[], row: number, col: number): string | null {
  const at = (r: number, c: number): number => (r < 0 || r >= ROWS || c < 0 || c >= COLS ? -1 : (ids[r * COLS + c] ?? -1));
  const me = at(row, col);
  const top = at(row - 1, col) !== me;
  const right = at(row, col + 1) !== me;
  const below = at(row + 1, col) !== me;
  const left = at(row, col - 1) !== me;
  if (right && below) return "/";
  if ((right && top) || (below && left)) return "\\";
  if (right) return "|";
  if (below) return "_";
  const outLeft = at(row, col - 1) === -1;
  const outTop = at(row - 1, col) === -1;
  if (outLeft && outTop) return "/";
  if (outLeft) return "|";
  return null;
}

/** Draws the crystal: highlights in the glow, strokes between facets in the edges, the rest shaded in the body. */
function drawCrystal(cells: Cells, body: Grid, edges: Grid, glow: Grid): void {
  cells.ids.forEach((id, i) => {
    if (id < 0) return;
    const row = Math.floor(i / COLS);
    const col = i % COLS;
    const light = cells.light[i] ?? 0;
    const stroke = edgeChar(cells.ids, row, col);
    if (light >= GLOW_FROM) put(glow, row, col, stroke ?? GLOW_RAMP[Math.min(GLOW_RAMP.length - 1, Math.floor((light - GLOW_FROM) * 4.5))] ?? "@");
    else if (stroke) put(edges, row, col, stroke);
    else put(body, row, col, RAMP[Math.min(RAMP.length - 1, Math.floor((light / GLOW_FROM) * RAMP.length))] ?? ".");
  });
}

/** Sparkles circling the crystal, each on its own ring: bright in front, a dot behind, hidden by the crystal. */
const ORBITS = Array.from({ length: 12 }, (_, i) => ({
  radius: 1.15 + ((i * 7) % 5) * 0.14,
  height: -1.55 + ((i * 5) % 12) * 0.28,
  speed: (i % 2 === 0 ? 1 : -1) * (0.5 + ((i * 3) % 4) * 0.17),
  phase: i * 2.4,
}));
const TWINKLE = ["*", "+", "*", "."] as const;

/** Puts a character on one layer and clears that cell on the others, so no cell is drawn twice. */
function claim(layers: readonly Grid[], target: Grid, row: number, col: number, ch: string): void {
  for (const layer of layers) put(layer, row, col, layer === target ? ch : " ");
}

function drawOrbits(scene: Scene, depth: readonly number[], layers: readonly Grid[], glow: Grid): void {
  for (const o of ORBITS) {
    const a = o.phase + o.speed * scene.time;
    const p = turn({ x: o.radius * Math.cos(a), y: o.height + 0.12 * Math.sin(scene.time * 1.3 + o.phase), z: o.radius * Math.sin(a), d: 0 }, 0, scene.pitch);
    const col = Math.round(CX + p.x / COL_STEP);
    const row = Math.round(CY - p.y / ROW_STEP);
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) continue;
    if (p.z > (depth[row * COLS + col] ?? Infinity)) continue;
    const ch = p.z > 0 ? "." : (TWINKLE[Math.floor(scene.time * 5 + o.phase) % TWINKLE.length] ?? "*");
    claim(layers, glow, row, col, ch);
  }
}

function drawSparks(scene: Scene, layers: readonly Grid[], glow: Grid): void {
  for (const s of scene.sparks) {
    const row = Math.round(s.y);
    const col = Math.round(s.x);
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) continue;
    claim(layers, glow, row, col, sparkChar(s));
  }
}

/** The face always looks at the viewer: it clears a small window in the crystal and sits in it. */
function drawFace(scene: Scene, layers: readonly Grid[], face: Grid): void {
  const text = FACES[scene.mood][scene.cursorOn ? 0 : 1];
  const row = Math.round(CY - scene.bob + scene.lookY);
  const start = Math.round(CX - (text.length - 1) / 2 + scene.lookX);
  for (let r = row - 1; r <= row + 1; r++) {
    for (let c = start - 2; c < start + text.length + 2; c++) claim(layers, face, r, c, " ");
  }
  [...text].forEach((ch, i) => put(face, row, start + i, ch));
}

/** One frame: four layers of ROWS lines, COLS characters each; a cell is never used by two layers. */
export function render(scene: Scene): Layers {
  const body = blank();
  const edges = blank();
  const glow = blank();
  const face = blank();
  const layers = [body, edges, glow, face];
  const cells = castAll(scene);
  drawCrystal(cells, body, edges, glow);
  drawOrbits(scene, cells.depth, layers, glow);
  drawSparks(scene, layers, glow);
  drawFace(scene, layers, face);
  return { body: join(body), edges: join(edges), glow: join(glow), face: join(face) };
}
