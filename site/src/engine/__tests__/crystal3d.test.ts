import { describe, expect, it } from "vitest";
import { COLS, ROWS, STILL, render, type Layers, type Scene } from "../crystal3d";

const lines = (text: string) => text.split("\n");
const cell = (text: string, row: number, col: number) => lines(text)[row]?.[col] ?? " ";
const count = (text: string) => [...text].filter((ch) => ch !== " " && ch !== "\n").length;
const all = (l: Layers) => [l.body, l.edges, l.glow, l.face];
const MID_ROW = Math.floor(ROWS / 2);
const scene = (over: Partial<Scene>): Scene => ({ ...STILL, ...over });

describe("3D crystal in characters", () => {
  it("gives four layers of the same fixed size, whatever the pose", () => {
    for (const yaw of [0, 0.7, 2.1, 5]) {
      for (const layer of all(render(scene({ yaw, pitch: yaw / 9, time: yaw })))) {
        expect(lines(layer)).toHaveLength(ROWS);
        for (const line of lines(layer)) expect(line).toHaveLength(COLS);
      }
    }
  });

  it("never draws one cell on two layers", () => {
    const layers = all(render(scene({ time: 4.2, yaw: 1.3, sparks: [{ x: 31, y: 16, vx: 0, vy: 0, life: 1, span: 1 }] })));
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        expect(layers.filter((l) => cell(l, r, c) !== " ").length).toBeLessThanOrEqual(1);
      }
    }
  });

  it("puts the crystal in the middle and leaves the corners empty", () => {
    const { body, edges } = render(STILL);
    expect(count(body)).toBeGreaterThan(150);
    expect(count(edges)).toBeGreaterThan(60);
    for (const [r, c] of [[0, 0], [0, COLS - 1], [ROWS - 1, 0], [ROWS - 1, COLS - 1]] as const) {
      expect(cell(body, r, c)).toBe(" ");
      expect(cell(edges, r, c)).toBe(" ");
    }
  });

  it("looks the same after a sixth of a turn: it has six sides", () => {
    const a = render(scene({ yaw: 0.3 }));
    const b = render(scene({ yaw: 0.3 + Math.PI / 3 }));
    expect(b.body).toBe(a.body);
    expect(b.edges).toBe(a.edges);
  });

  it("changes as it turns and as it leans", () => {
    const base = render(STILL);
    expect(render(scene({ yaw: STILL.yaw + 0.4 })).body).not.toBe(base.body);
    expect(render(scene({ pitch: 0.5 })).body).not.toBe(base.body);
  });

  it("draws strokes between facets with line characters only", () => {
    const strokes = new Set([...render(scene({ yaw: 0.9, pitch: 0.2 })).edges].filter((ch) => ch !== " " && ch !== "\n"));
    for (const ch of strokes) expect("/\\|_").toContain(ch);
    expect(strokes.size).toBeGreaterThanOrEqual(3);
  });

  it("floats up when bob grows", () => {
    const top = (text: string) => lines(text).findIndex((line) => line.trim() !== "");
    expect(top(render(scene({ bob: 2 })).edges)).toBe(top(render(STILL).edges) - 2);
  });

  it("shows the face of each mood, its cursor blinking, in a cleared window", () => {
    const face = (over: Partial<Scene>) => lines(render(scene(over)).face)[MID_ROW]?.trim();
    expect(face({})).toBe(">_");
    expect(face({ cursorOn: false })).toBe(">");
    expect(face({ mood: "happy" })).toBe("^_^");
    expect(face({ mood: "dizzy" })).toBe("@_@");
    const { body, edges, face: layer } = render(STILL);
    const col = lines(layer)[MID_ROW]?.indexOf(">") ?? -1;
    expect(cell(body, MID_ROW, col - 1)).toBe(" ");
    expect(cell(edges, MID_ROW - 1, col)).toBe(" ");
  });

  it("moves the face toward where it looks", () => {
    const where = (over: Partial<Scene>) => {
      const rows = lines(render(scene(over)).face);
      const row = rows.findIndex((line) => line.includes(">"));
      return { row, col: rows[row]?.indexOf(">") ?? -1 };
    };
    const centre = where({});
    expect(where({ lookX: 2 }).col).toBe(centre.col + 2);
    expect(where({ lookY: -1 }).row).toBe(centre.row - 1);
  });

  it("draws sparks in the glow, and ignores those off the grid", () => {
    const glow = (sparks: Scene["sparks"]) => render(scene({ sparks })).glow;
    const spark = { vx: 0, vy: 0, life: 1, span: 1 };
    expect(cell(glow([{ ...spark, x: 3, y: 2 }]), 2, 3)).toBe("*");
    expect(cell(glow([{ ...spark, x: 3, y: 2, life: 0.1 }]), 2, 3)).toBe(".");
    expect(glow([{ ...spark, x: -5, y: 2 }, { ...spark, x: 3, y: 99 }])).toBe(glow([]));
  });

  it("makes sparkles circle around: they move with time and pass behind the crystal", () => {
    const sparkles = (time: number) => count(render(scene({ time })).glow.replace(/[@/\\|_]/g, " "));
    expect(render(scene({ time: 1 })).glow).not.toBe(render(scene({ time: 2.5 })).glow);
    const seen = Array.from({ length: 40 }, (_, i) => sparkles(i * 0.37));
    expect(Math.max(...seen)).toBeGreaterThan(Math.min(...seen));
    expect(Math.max(...seen)).toBeLessThanOrEqual(12);
  });
});
