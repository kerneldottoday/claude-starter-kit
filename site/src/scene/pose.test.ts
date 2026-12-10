import { describe, expect, it } from "vitest";
import { buildCrystal, FLOATS_PER_VERTEX } from "./geometry";
import type { Mat4, Vec3 } from "./mat4";
import { joined, keepClear, shardMatrix, type View } from "./pose";

const CAMERA_DISTANCE = 6;
const HALF_HEIGHT = Math.tan((35 * Math.PI) / 360) * CAMERA_DISTANCE;
const view = (aspect: number): View => ({ halfWidth: HALF_HEIGHT * aspect, halfHeight: HALF_HEIGHT, distance: CAMERA_DISTANCE });
const VIEWS = { "2560×1080": view(2560 / 1080), "1440×900": view(1440 / 900), "390×844": view(390 / 844) };

/** A shard as a convex solid in the world: its corners, its face normals, its edge directions. */
interface Solid {
  readonly points: readonly Vec3[];
  readonly normals: readonly Vec3[];
  readonly edges: readonly Vec3[];
}

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function apply(m: Mat4, [x, y, z]: Vec3): Vec3 {
  const at = (i: number) => m[i] ?? 0;
  return [
    at(0) * x + at(4) * y + at(8) * z + at(12),
    at(1) * x + at(5) * y + at(9) * z + at(13),
    at(2) * x + at(6) * y + at(10) * z + at(14),
  ];
}

function solid(vertices: readonly number[], m: Mat4): Solid {
  const corners: Vec3[] = [];
  for (let i = 0; i < vertices.length; i += FLOATS_PER_VERTEX) {
    corners.push(apply(m, [vertices[i] ?? 0, vertices[i + 1] ?? 0, vertices[i + 2] ?? 0]));
  }
  const triangles = Array.from({ length: corners.length / 3 }, (_, t) => corners.slice(t * 3, t * 3 + 3) as [Vec3, Vec3, Vec3]);
  return {
    points: corners,
    normals: triangles.map(([a, b, c]) => cross(sub(b, a), sub(c, a))),
    edges: triangles.flatMap(([a, b, c]) => [sub(b, a), sub(c, b), sub(a, c)]),
  };
}

function middle(s: Solid): Vec3 {
  const sum = s.points.reduce<Vec3>((acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]], [0, 0, 0]);
  return [sum[0] / s.points.length, sum[1] / s.points.length, sum[2] / s.points.length];
}

function reach(s: Solid): number {
  const m = middle(s);
  return Math.max(...s.points.map((p) => Math.hypot(...sub(p, m))));
}

/** How deep two convex solids go into each other (0 when they only touch or are apart). Separating axis test. */
function penetration(a: Solid, b: Solid): number {
  if (Math.hypot(...sub(middle(a), middle(b))) > reach(a) + reach(b)) return 0;
  const axes = [...a.normals, ...b.normals, ...a.edges.flatMap((e) => b.edges.map((f) => cross(e, f)))];
  let smallest = Infinity;
  for (const axis of axes) {
    const length = Math.hypot(...axis);
    if (length < 1e-9) continue;
    const span = (s: Solid) => s.points.map((p) => dot(p, axis) / length);
    const pa = span(a);
    const pb = span(b);
    const overlap = Math.min(Math.max(...pa), Math.max(...pb)) - Math.max(Math.min(...pa), Math.min(...pb));
    if (overlap <= 0) return 0;
    smallest = Math.min(smallest, overlap);
  }
  return smallest;
}

const shards = buildCrystal();

function worstOverlap(v: View) {
  let worst = { depth: 0, progress: 0, seconds: 0, pair: "" };
  for (let step = 0; step <= 240; step += 1) {
    const progress = step / 240;
    // The crystal turns by itself (one full turn ≈ 28.6 s): try it at many angles.
    for (const seconds of Array.from({ length: 30 }, (_, k) => k * 0.97)) {
      const solids = shards.map((s, i) => solid(s.vertices, shardMatrix(i, s.center, progress, seconds, v)));
      solids.forEach((a, i) =>
        solids.slice(i + 1).forEach((b, k) => {
          const depth = penetration(a, b);
          if (depth > worst.depth) worst = { depth, progress, seconds, pair: `${i}-${i + 1 + k}` };
        }),
      );
    }
  }
  return worst;
}

describe("crystal assembly", () => {
  it.each(Object.entries(VIEWS))("no two shards go into each other on %s", (_, v) => {
    expect(worstOverlap(v).depth).toBeLessThan(1e-3);
  }, 60_000);

  it("ends as one crystal: every shard exactly in place", () => {
    shards.forEach((_, i) => expect(joined(1, i)).toBe(1));
  });

  it("starts apart: no shard in place at the top of the page", () => {
    shards.forEach((_, i) => expect(joined(0, i)).toBe(0));
  });

  it("keeps a waiting shard clear by pushing it back along the line of sight, same place on screen", () => {
    const camera: Vec3 = [0, 0, 6];
    const pushed = keepClear([1, 0.5, 1], camera, 3);
    expect(Math.hypot(...pushed)).toBeCloseTo(3, 6);
    expect(pushed[0] / (6 - pushed[2])).toBeCloseTo(1 / 5, 6);
    expect(pushed[1] / (6 - pushed[2])).toBeCloseTo(0.5 / 5, 6);
    expect(keepClear([4, 0, 0], camera, 3)).toEqual([4, 0, 0]);
  });
});
