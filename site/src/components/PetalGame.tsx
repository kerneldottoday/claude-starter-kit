"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { begin, LIVES, NEW_GAME, tick, verdict, type Game, type Phase } from "@/engine/petalGame";
import { seeded } from "@/engine/sparks";
import { dispose, hexToRgb, onRestore, renderLines, setVisible } from "./linefield/engine";
import { drawPetals, reachOf, type Flash } from "./linefield/petalScene";
import { pathOf } from "@/i18n/langs";
import { onMotion, wantsStill, watchInView } from "./motion";
import { useText } from "./TextProvider";
import styles from "./PetalGame.module.css";

/** Width and height of a line cell: finer on a phone, so the crystal keeps its face. */
const CELL: readonly [number, number] = [4, 3];
const CELL_SMALL: readonly [number, number] = [3, 2];
const SMALL = 700;
const FRAME_MS = 1000 / 45;
const FLASH_S = 0.45;
const GLAD_S = 0.5;
/** Crystal speed with the arrow keys, in screens per second. */
const KEY_SPEED = 1.15;
const PINK = hexToRgb("#ff8db3");

interface Hud {
  readonly phase: Phase;
  readonly score: number;
  readonly lives: number;
}

const HOME: Hud = { phase: "ready", score: 0, lives: LIVES };

interface PetalGameProps {
  /** Opened with the old code, over a page that is not lost: other words, and a button that closes it. */
  readonly secret?: { readonly title: string; readonly text: string; readonly close: string; readonly label: string; readonly onClose: () => void };
}

/**
 * A night scene in pink lines, and a small game: the crystal catches the petals the wind takes.
 * Nothing falls before the person presses Play. With reduced motion or paused animations the scene is a still picture until then.
 */
export function PetalGame({ secret }: PetalGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const control = useRef<{ play: () => void; stop: () => void }>({ play: () => undefined, stop: () => undefined });
  const [hud, setHud] = useState<Hud>(HOME);
  const { lang, game: t } = useText();

  useEffect(() => {
    const canvas = canvasRef.current;
    const source = document.createElement("canvas");
    const ctx = source.getContext("2d");
    if (!canvas || !ctx) return;
    const rand = seeded(Date.now());
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const keys = new Set<string>();
    let game: Game = NEW_GAME;
    let flashes: readonly Flash[] = [];
    let gladUntil = 0;
    let aim = 0.5;
    let time = 3;
    let dim = 0;
    let cell = CELL;
    let last = 0;
    let raf = 0;
    let visible = false;
    let still = wantsStill();

    const paint = (): void => {
      drawPetals(ctx, source.width, source.height, time, game, flashes, time < gladUntil, dim);
      const done = renderLines(source, canvas, { fg: PINK, cell, reveal: 1, edgeTop: 0.06, edgeBottom: 0, gamma: 1, time }, dpr);
      onRestore(canvas, run);
      if (!done) run();
    };
    const show = (): void => {
      setHud((old) => (old.phase === game.phase && old.score === game.score && old.lives === game.lives ? old : { phase: game.phase, score: game.score, lives: game.lives }));
    };
    const advance = (dt: number): void => {
      time += dt;
      dim += ((game.phase === "playing" ? 1 : 0) - dim) * (1 - Math.exp(-5 * dt));
      const push = (keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0);
      if (push) aim = Math.min(0.96, Math.max(0.04, game.x + push * KEY_SPEED * 0.14));
      const step = tick(game, dt, aim, reachOf(source.width, source.height), rand);
      game = step.game;
      if (step.hits.some((hit) => hit.caught)) gladUntil = time + GLAD_S;
      flashes = [...flashes, ...step.hits.map((hit) => ({ x: hit.x, caught: hit.caught, age: 0 }))]
        .map((flash) => ({ ...flash, age: flash.age + dt / FLASH_S }))
        .filter((flash) => flash.age < 1);
    };
    const loop = (now: number): void => {
      raf = 0;
      if (!visible) return;
      const moving = game.phase === "playing" || !still;
      if (moving && now - last < FRAME_MS) {
        raf = requestAnimationFrame(loop);
        return;
      }
      if (moving) advance(Math.min(0.05, (now - last) / 1000));
      last = now;
      show();
      if (moving) raf = requestAnimationFrame(loop);
      paint();
    };
    function run(): void {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    }

    control.current = {
      play: () => {
        game = begin(game);
        flashes = [];
        last = performance.now();
        show();
        run();
      },
      stop: () => {
        game = { ...NEW_GAME, x: game.x };
        show();
        run();
      },
    };

    const onPointer = (e: PointerEvent): void => {
      const box = canvas.getBoundingClientRect();
      if (box.width) aim = (e.clientX - box.left) / box.width;
    };
    const onKey = (e: KeyboardEvent): void => {
      if (game.phase !== "playing") return;
      if (e.key === "Escape") {
        // In the secret game, the first Escape ends the round; only the next one closes the window.
        e.preventDefault();
        control.current.stop();
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      if (e.type === "keydown") keys.add(e.key);
      else keys.delete(e.key);
    };
    const onBlur = (): void => keys.clear();
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      cell = canvas.clientWidth < SMALL ? CELL_SMALL : CELL;
      source.width = Math.max(1, Math.ceil(canvas.clientWidth / cell[0]));
      source.height = Math.max(1, Math.ceil(canvas.clientHeight / cell[0]));
      run();
    });
    const unwatch = watchInView(canvas, (seen) => {
      visible = seen;
      setVisible(canvas, seen);
      last = performance.now();
      run();
    });
    const unlisten = onMotion(() => {
      still = wantsStill();
      run();
    });

    resize.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    window.addEventListener("blur", onBlur);
    return () => {
      cancelAnimationFrame(raf);
      visible = false;
      resize.disconnect();
      unwatch();
      unlisten();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", onBlur);
      dispose(canvas);
    };
  }, []);

  const play = useCallback(() => control.current.play(), []);
  const playing = hud.phase === "playing";
  const over = hud.phase === "over";
  const Title = secret ? "h2" : "h1";

  return (
    <section className={styles.stage} data-petal-game="" data-phase={hud.phase} aria-label={secret?.label ?? t.label}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.intro} inert={playing}>
        <p className={styles.code}>&gt; {secret ? "↑↑↓↓←→←→BA" : "404"}</p>
        <Title className={styles.title}>{secret?.title ?? t.title}</Title>
        <p className={styles.text}>{over ? verdict(hud.score, t.verdict) : (secret?.text ?? t.text)}</p>
        <div className={styles.actions}>
          <button type="button" className="btn-primary" onClick={play}>
            {over ? t.again : t.play}
          </button>
          {secret ? (
            <button type="button" className="btn-secondary" onClick={secret.onClose}>
              {secret.close}
            </button>
          ) : (
            <a className="btn-secondary" href={pathOf(lang)}>
              {t.home}
            </a>
          )}
        </div>
        <p className={styles.hint}>{t.hint}</p>
      </div>
      <div className={styles.hud} aria-hidden="true">
        <span>{String(hud.score).padStart(2, "0")}</span>
        <span className={styles.lives}>
          {Array.from({ length: LIVES }, (_, i) => (
            <i key={i} data-left={i < hud.lives} />
          ))}
        </span>
      </div>
      <p className="visually-hidden" role="status">
        {playing ? t.started : over ? verdict(hud.score, t.verdict) : ""}
      </p>
    </section>
  );
}
