import { begin, CATCH_Y, driftX, GROUND_Y, LIVES, NEW_GAME, tick, verdict, wind, type Falling, type Game } from "../petalGame";
import { seeded } from "../sparks";

const thing = (over: Partial<Falling> = {}): Falling => ({ id: 1, kind: "petal", x: 0.5, y: 0.1, sway: 0, speed: 0.5, ...over });
const playing = (over: Partial<Game> = {}): Game => ({ ...begin(NEW_GAME), nextIn: 99, ...over });
const rand = () => 0.5;

describe("the petal game", () => {
  it("waits for the player: nothing falls before the start, but the crystal follows", () => {
    const { game } = tick(NEW_GAME, 1, 0.9, 0.06, rand);
    expect(game.phase).toBe("ready");
    expect(game.falling).toHaveLength(0);
    expect(game.x).toBeGreaterThan(0.85);
  });

  it("drops a first petal soon after the start", () => {
    const { game } = tick(begin(NEW_GAME), 0.5, 0.5, 0.06, rand);
    expect(game.falling).toHaveLength(1);
    expect(game.falling[0]?.kind).toBe("petal");
  });

  it("gives a point for a petal caught, and five for a page", () => {
    const petal = thing({ y: CATCH_Y });
    const page = thing({ id: 2, kind: "page", y: CATCH_Y });
    const at = driftX({ ...petal, y: petal.y + 0.005 });
    const { game, hits } = tick(playing({ x: at, falling: [petal, page] }), 0.01, at, 0.06, rand);
    expect(game.score).toBe(6);
    expect(game.falling).toHaveLength(0);
    expect(hits.every((h) => h.caught)).toBe(true);
  });

  it("takes a life for a petal on the ground, none for a page", () => {
    const petal = thing({ x: 0.1, y: GROUND_Y });
    const page = thing({ id: 2, kind: "page", x: 0.1, y: GROUND_Y });
    const { game, hits } = tick(playing({ x: 0.9, falling: [petal, page] }), 0.01, 0.9, 0.06, rand);
    expect(game.lives).toBe(LIVES - 1);
    expect(game.score).toBe(0);
    expect(hits).toHaveLength(2);
  });

  it("ends when the lives run out, and starts again clean", () => {
    const { game } = tick(playing({ lives: 1, score: 7, x: 0.9, falling: [thing({ x: 0.1, y: GROUND_Y })] }), 0.01, 0.9, 0.06, rand);
    expect(game.phase).toBe("over");
    expect(game.falling).toHaveLength(0);
    expect(begin(game)).toMatchObject({ phase: "playing", score: 0, lives: LIVES });
  });

  it("gets harder, and stays playable", () => {
    expect(wind(0)).toBe(0);
    expect(wind(60)).toBeGreaterThan(wind(10));
    expect(wind(9999)).toBeLessThanOrEqual(1);
  });

  it("can be played for a minute by someone who follows the lowest petal", () => {
    const r = seeded(7);
    let game = begin(NEW_GAME);
    for (let t = 0; t < 60 && game.phase === "playing"; t += 0.025) {
      const lowest = [...game.falling].sort((a, b) => b.y - a.y)[0];
      game = tick(game, 0.025, lowest ? driftX(lowest) : 0.5, 0.06, r).game;
    }
    expect(game.phase).toBe("playing");
    expect(game.score).toBeGreaterThan(50);
  });

  it("keeps everything on screen", () => {
    expect(driftX(thing({ x: 2 }))).toBeLessThanOrEqual(0.97);
    expect(driftX(thing({ x: -2 }))).toBeGreaterThanOrEqual(0.03);
  });

  it("ends on a kind word", () => {
    expect(verdict(0)).toContain("Try again");
    expect(verdict(1)).toContain("1 point.");
    expect(verdict(12)).toContain("12 points");
    expect(verdict(40)).toContain("40 points");
  });
});
