import { chain, normalize, rotation, scaling, transformPoint, translation, type Mat4, type Vec3 } from "./mat4";

/** Where a shard floats before it joins the crystal: a place on screen (-1..1), a depth, a tumble. */
interface Scatter {
  readonly at: readonly [number, number];
  readonly depth: number;
  readonly axis: Vec3;
  readonly turn: number;
  readonly drift: number;
}

/** The middle of the screen stays free: the title sits there while the shards are apart. */
const SCATTER: readonly Scatter[] = [
  { at: [-0.8, 0.56], depth: 0.6, axis: normalize([0.4, 1, 0.3]), turn: 2.4, drift: 0.16 },
  { at: [0.9, 0.3], depth: -0.5, axis: normalize([1, 0.3, -0.5]), turn: -2.9, drift: -0.12 },
  { at: [0.74, -0.66], depth: 1.1, axis: normalize([-0.3, 0.8, 1]), turn: 3.3, drift: 0.14 },
  { at: [-0.68, -0.72], depth: 1.5, axis: normalize([0.8, -0.4, 0.6]), turn: -2.2, drift: -0.18 },
  { at: [-0.96, -0.08], depth: -1.3, axis: normalize([0.2, 0.5, -1]), turn: 2.8, drift: 0.1 },
  { at: [0.34, 0.86], depth: -1.8, axis: normalize([-1, 0.6, 0.2]), turn: -3.1, drift: -0.15 },
];

const UP: Vec3 = [0, 1, 0];
const SIDE: Vec3 = [1, 0, 0];
const FRONT: Vec3 = [0, 0, 1];
const CRYSTAL_SCALE = 0.82;
const CRYSTAL_LIFT = 0.22;
/** On a tall screen the shards keep clear of the title above and below instead of left and right. */
const TALL_MIN_HEIGHT = 0.72;
const TALL_SETBACK = 3;
const TALL_EXTRA_LIFT = 0.4;
/** Below this half-width of the view, the crystal is scaled down, but never under NARROW_MIN_FIT. */
const WIDTH_FOR_FULL_SIZE = 1.4;
const NARROW_MIN_FIT = 0.6;

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function ease(value: number): number {
  const t = clamp01(value);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/**
 * 0 = apart, 1 = in place. The shards come home one at a time: while one travels, the others are either
 * still far out or already in the crystal, so two of them never cross paths, whatever the crystal's turn.
 */
const ASSEMBLY_START = 0.04;
const ASSEMBLY_END = 0.85;
const TRAVEL = (ASSEMBLY_END - ASSEMBLY_START) / 6;

export function joined(progress: number, index: number): number {
  return ease((progress - ASSEMBLY_START - index * TRAVEL) / TRAVEL);
}

export interface View {
  /** Half the width and height of what the camera sees at the crystal's depth. */
  readonly halfWidth: number;
  readonly halfHeight: number;
  /** From the camera to the crystal. */
  readonly distance: number;
}

function isTall(view: View): boolean {
  return view.halfWidth < view.halfHeight;
}

function scatterPoint(s: Scatter, view: View): Vec3 {
  const tall = isTall(view);
  const y = tall ? Math.sign(s.at[1] || 1) * Math.max(Math.abs(s.at[1]), TALL_MIN_HEIGHT) : s.at[1];
  // On a phone the shards float further away: smaller, so they frame the title instead of covering it.
  const depth = tall ? s.depth - TALL_SETBACK : s.depth;
  // A shard closer to the camera sees a narrower slice of the scene: pull it in so it stays on screen.
  const reach = (view.distance - depth) / view.distance;
  return [s.at[0] * view.halfWidth * reach, y * view.halfHeight * reach, depth];
}

/** The whole crystal: it turns slowly on itself, a little faster as you scroll, and leans like the logo. */
/** On a narrow screen the crystal shrinks to fit the width. */
function crystalScale(view: View): number {
  return CRYSTAL_SCALE * Math.min(1, Math.max(NARROW_MIN_FIT, view.halfWidth / WIDTH_FOR_FULL_SIZE));
}

export function crystalMatrix(progress: number, seconds: number, view: View): Mat4 {
  // On a narrow screen it shrinks and rises, to leave the bottom to the three steps.
  const lift = CRYSTAL_LIFT + (isTall(view) ? TALL_EXTRA_LIFT : 0);
  return chain(
    translation([0, lift * ease(progress * 1.4), 0]),
    rotation(FRONT, -0.12),
    rotation(SIDE, 0.2),
    rotation(UP, seconds * 0.22 + progress * 4.2),
    scaling(crystalScale(view)),
  );
}

/**
 * How a shard comes home, read backwards from "in place" (apart = 0) to "far away" (apart = 1):
 * 1. it slides straight into its slot from outside: the one move that only takes it away from its neighbours;
 * 2. before that, it goes around the crystal at a safe distance, to the point just outside its slot;
 * 3. before that, it comes straight in along its own line from the middle, where no other shard waits.
 * It tumbles only while it is at least at the safe distance, so it never swings into anything.
 */
const SLIDE_END = 0.3;
const AROUND_END = 0.6;
/** In crystal units, from the slot: the crystal's reach (1) plus the shard's own (≈ 1.06), with a margin. */
const DOCK = 2.1;
/** In crystal units: from a shard's middle to its farthest corner (the tip of the crystal). */
const SHARD_REACH = 1.07;

const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const times = (a: Vec3, k: number): Vec3 => [a[0] * k, a[1] * k, a[2] * k];
const share = (value: number, from: number, to: number): number => clamp01((value - from) / (to - from));

/** From a to b around the origin: the distance to the origin goes straight from |a| to |b|, never below the smaller. */
export function arc(a: Vec3, b: Vec3, t: number): Vec3 {
  const ra = Math.hypot(...a);
  const rb = Math.hypot(...b);
  const ua = normalize(a);
  const ub = normalize(b);
  const angle = Math.acos(Math.min(1, Math.max(-1, ua[0] * ub[0] + ua[1] * ub[1] + ua[2] * ub[2])));
  const along = angle < 1e-4 ? add(times(ua, 1 - t), times(ub, t)) : add(times(ua, Math.sin((1 - t) * angle)), times(ub, Math.sin(t * angle)));
  return times(normalize(along), ra + (rb - ra) * t);
}

/**
 * Pushes a point (seen from the crystal's middle) back along the camera's line of sight until it is `clear` away:
 * it stays at the same place on screen, only a little further and smaller.
 */
export function keepClear(point: Vec3, camera: Vec3, clear: number): Vec3 {
  if (Math.hypot(...point) >= clear) return point;
  const v = sub(point, camera);
  const vv = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
  const av = camera[0] * v[0] + camera[1] * v[1] + camera[2] * v[2];
  const aa = camera[0] * camera[0] + camera[1] * camera[1] + camera[2] * camera[2];
  const k = (-av + Math.sqrt(Math.max(0, av * av - vv * (aa - clear * clear)))) / vv;
  return add(camera, times(v, Math.max(1, k)));
}

/** Where the shard's middle is, seen from the crystal's middle, on the way from its slot to its scattered place. */
function journey(dock: Vec3, scattered: Vec3, apart: number): Vec3 {
  if (apart <= SLIDE_END) return dock;
  const near = times(normalize(scattered), Math.hypot(...dock));
  if (apart <= AROUND_END) return arc(dock, near, share(apart, SLIDE_END, AROUND_END));
  return add(near, times(sub(scattered, near), share(apart, AROUND_END, 1)));
}

/** One shard: far away and tumbling while apart, exactly in place once joined. */
export function shardMatrix(index: number, center: Vec3, progress: number, seconds: number, view: View): Mat4 {
  const s = SCATTER[index % SCATTER.length];
  const crystal = crystalMatrix(progress, seconds, view);
  if (!s) return crystal;
  const apart = 1 - joined(progress, index);
  const outward = normalize([center[0], 0, center[2]]);
  const out = times(outward, DOCK * share(apart, 0, SLIDE_END));

  const origin = transformPoint(crystal, [0, 0, 0]);
  const here = transformPoint(crystal, add(center, out));
  const dock = sub(transformPoint(crystal, add(center, times(outward, DOCK))), origin);
  const bob = Math.sin(seconds * 0.6 + index * 1.7) * 0.06;
  // A waiting shard keeps far enough out that one going around the crystal cannot reach it.
  const clear = crystalScale(view) * 2 * SHARD_REACH + Math.hypot(...dock);
  const placed = add(sub(transformPoint(crystal, center), origin), add(scatterPoint(s, view), [0, bob, 0]));
  const scattered = keepClear(placed, sub([0, 0, view.distance], origin), clear);
  const travel = sub(add(origin, journey(dock, scattered, apart)), here);
  const tumble = share(apart, SLIDE_END, 1);

  return chain(
    translation(apart > SLIDE_END ? travel : [0, 0, 0]),
    crystal,
    translation(out),
    translation(center),
    rotation(s.axis, (s.turn + seconds * s.drift) * tumble),
    translation(times(center, -1)),
  );
}
