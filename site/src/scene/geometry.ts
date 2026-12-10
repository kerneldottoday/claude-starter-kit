import { normalize, type Vec3 } from "./mat4";

/**
 * The Startite crystal, same proportions as the logo: a six-sided point.
 * It is cut into six shards that meet on its axis, so they can fly apart and come back together.
 */
export const SHARD_COUNT = 6;
/** position (3) + normal (3) + edge coordinates (3) */
export const FLOATS_PER_VERTEX = 9;
export const VERTICES_PER_SHARD = 24;

const RADIUS = 0.62;
const SHOULDER = 0.43;
const TIP = 1;

type Triangle = readonly [Vec3, Vec3, Vec3];

function sub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function mean(points: readonly Vec3[]): Vec3 {
  const sum = points.reduce<Vec3>((acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]], [0, 0, 0]);
  return [sum[0] / points.length, sum[1] / points.length, sum[2] / points.length];
}

/** Edge coordinates: a component reaches 0 on an edge that should shine, and stays at 1 on a hidden diagonal. */
const ALL_EDGES: Triangle = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const FIRST_HALF: Triangle = [[1, 1, 0], [0, 1, 0], [0, 1, 1]];
const SECOND_HALF: Triangle = [[1, 0, 1], [0, 1, 1], [0, 0, 1]];

function vertices(corners: Triangle, edges: Triangle): number[] {
  const n = normalize(cross(sub(corners[1], corners[0]), sub(corners[2], corners[0])));
  return corners.flatMap((corner, i) => [...corner, ...n, ...(edges[i] ?? ALL_EDGES[0])]);
}

/** A flat face with 3 or 4 corners, turned so that it faces away from `inside`. */
function face(corners: readonly Vec3[], inside: Vec3): number[] {
  const [a, b, c] = corners;
  if (!a || !b || !c) return [];
  const outward = dot(cross(sub(b, a), sub(c, a)), sub(a, inside)) >= 0;
  const [p, q, r, s] = outward ? corners : [a, ...corners.slice(1).reverse()];
  if (!p || !q || !r) return [];
  if (!s) return vertices([p, q, r], ALL_EDGES);
  return [...vertices([p, q, r], FIRST_HALF), ...vertices([p, r, s], SECOND_HALF)];
}

function ring(index: number, y: number): Vec3 {
  const angle = (index / SHARD_COUNT) * Math.PI * 2;
  return [Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS];
}

export interface Shard {
  readonly center: Vec3;
  readonly vertices: readonly number[];
}

function shard(index: number): Shard {
  const top: Vec3 = [0, TIP, 0];
  const bottom: Vec3 = [0, -TIP, 0];
  const a0 = ring(index, SHOULDER);
  const a1 = ring(index + 1, SHOULDER);
  const c0 = ring(index, -SHOULDER);
  const c1 = ring(index + 1, -SHOULDER);
  const center = mean([top, bottom, a0, a1, c0, c1]);
  const faces = [[a0, a1, c1, c0], [top, a0, a1], [bottom, c0, c1], [top, a0, c0, bottom], [top, a1, c1, bottom]];
  return { center, vertices: faces.flatMap((corners) => face(corners, center)) };
}

export function buildCrystal(): readonly Shard[] {
  return Array.from({ length: SHARD_COUNT }, (_, i) => shard(i));
}
