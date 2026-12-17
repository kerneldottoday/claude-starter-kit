"use client";

import { useEffect, useRef, useState } from "react";
import { COLS, ROWS, STILL, render, type Mood } from "@/engine/crystal3d";
import { isLate } from "@/engine/eggs";
import { nextTip } from "@/engine/tips";
import { burst, seeded, step, trail, type Spark } from "@/engine/sparks";
import { onMotion, wantsStill, watchInView } from "./motion";
import { useText } from "./TextProvider";
import styles from "./CrystalStage.module.css";

/** Radians per second: how fast it turns by itself, and above which it gets dizzy (then calms down). */
const CRUISE = 0.55;
const DIZZY_FROM = 11;
const DIZZY_UNTIL = 3;
/** A press that moves less than this many pixels is a click, not a drag. */
const CLICK_SLOP = 6;
const FRAME_MS = 30;
/** Seconds on screen with nobody moving before it falls asleep, and how slowly it turns then. */
const SLEEP_AFTER = 60;
const SLEEP_CRUISE = 0.12;
const TYPE_SPEED = 32;
const STILL_FRAME = render(STILL);

/** Everything that moves, kept outside React: the loop reads and writes it 30 times a second. */
interface Live {
  yaw: number;
  pitch: number;
  spin: number;
  time: number;
  lookX: number;
  lookY: number;
  /** Where the pointer is, from -1 to 1 on each axis; 0 when it is away. */
  aimX: number;
  aimY: number;
  mood: Mood;
  happyUntil: number;
  sparks: readonly Spark[];
  text: string;
  /** What it says when spun too fast, in the language of the page. */
  readonly dizzyLine: string;
  readonly sleepLine: string;
  /** The last sign of life: a move, a key, a scroll. */
  activeAt: number;
  typed: number;
  drag: { x: number; moved: number } | null;
  lastTrail: { x: number; y: number };
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
/** Moves a value toward a target, the same way at any frame rate. */
const ease = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt));

function say(live: Live, text: string): void {
  live.text = text;
  live.typed = 0;
}

/** One step of time: the spin slows back to its cruise, the face follows the pointer, moods come and go. */
function advance(live: Live, dt: number): void {
  live.time += dt;
  live.spin = ease(live.spin, (live.mood === "asleep" ? SLEEP_CRUISE : CRUISE) * (live.spin < 0 ? -1 : 1), 1.5, dt);
  live.yaw += live.spin * dt;
  live.pitch = ease(live.pitch, STILL.pitch + live.aimY * 0.42, 5, dt);
  live.lookX = ease(live.lookX, clamp(live.aimX * 2.6, -2, 2), 9, dt);
  live.lookY = ease(live.lookY, clamp(live.aimY * 1.3, -1, 1), 9, dt);
  live.sparks = step(live.sparks, dt);
  live.typed = Math.min(live.text.length, live.typed + TYPE_SPEED * dt);
  const speed = Math.abs(live.spin);
  if (live.mood !== "dizzy" && speed > DIZZY_FROM) {
    live.mood = "dizzy";
    say(live, live.dizzyLine);
  } else if (live.mood === "dizzy" && speed < DIZZY_UNTIL) {
    live.mood = "idle";
  } else if (live.mood === "idle" && live.time - live.activeAt > SLEEP_AFTER) {
    live.mood = "asleep";
    say(live, live.sleepLine);
  } else if ((live.mood === "happy" || live.mood === "startled") && live.time > live.happyUntil) {
    live.mood = "idle";
  }
}

/**
 * The Startite mascot: a 3D crystal drawn in characters, in real time.
 * Its face follows the pointer; drag it to spin it, click it (or the button) for sparks and a tip; spin it too fast and it gets dizzy.
 * Runs only while on screen. With reduced motion, paused animations or no script it is a still drawing.
 */
export function CrystalStage({ className }: { readonly className?: string | undefined }) {
  const { crystal, tips } = useText();
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLPreElement>(null);
  const edges = useRef<HTMLPreElement>(null);
  const glow = useRef<HTMLPreElement>(null);
  const face = useRef<HTMLPreElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const rest = useRef<HTMLSpanElement>(null);
  const tip = useRef(-1);
  /** Set by the loop below: the button and a click on the crystal give the next tip the same way. */
  const giveTip = useRef<() => void>(() => undefined);
  const [alive, setAlive] = useState(false);
  /** The last tip, whole, for screen readers: the typed line is drawn letter by letter. */
  const [spoken, setSpoken] = useState("");

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const rand = seeded(Date.now());
    const greeting = isLate(new Date().getHours()) ? crystal.late : crystal.hello;
    const live: Live = {
      yaw: STILL.yaw, pitch: STILL.pitch, spin: CRUISE, time: 0, lookX: 0, lookY: 0, aimX: 0, aimY: 0,
      mood: "idle", happyUntil: 0, sparks: [], text: greeting, dizzyLine: crystal.dizzy, sleepLine: crystal.asleep, activeAt: 0, typed: 0, drag: null, lastTrail: { x: 0, y: 0 },
    };
    let running = false;
    let raf = 0;
    let last = 0;

    const paint = () => {
      const frame = render({
        yaw: live.yaw, pitch: live.pitch, bob: Math.sin(live.time * 1.4) * 0.9, lookX: live.lookX, lookY: live.lookY,
        mood: live.mood, cursorOn: Math.floor(live.time * 1.8) % 2 === 0, time: live.time, sparks: live.sparks,
      });
      if (body.current) body.current.textContent = frame.body;
      if (edges.current) edges.current.textContent = frame.edges;
      if (glow.current) glow.current.textContent = frame.glow;
      if (face.current) face.current.textContent = frame.face;
      paintLine();
    };
    /** The letters still to come keep their place, unseen: a long tip never moves the page while it is typed. */
    const paintLine = () => {
      const typed = Math.floor(live.typed);
      if (caption.current) caption.current.textContent = live.text.slice(0, typed);
      if (rest.current) rest.current.textContent = live.text.slice(typed);
    };
    giveTip.current = () => {
      tip.current = nextTip(tip.current);
      const text = tips.list[tip.current] ?? crystal.hello;
      say(live, text);
      setSpoken(text);
      if (live.mood !== "dizzy") {
        live.mood = "happy";
        live.happyUntil = live.time + 1.3;
      }
      if (running) return;
      live.typed = text.length;
      paintLine();
    };
    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      advance(live, Math.min(0.05, (now - last) / 1000));
      last = now;
      paint();
    };
    const setRunning = (on: boolean) => {
      if (on === running) return;
      running = on;
      cancelAnimationFrame(raf);
      if (on) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    /** The pointer in grid cells, and from -1 to 1 across the stage. */
    const locate = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const u = (e.clientX - box.left) / box.width;
      const v = (e.clientY - box.top) / box.height;
      return { col: u * COLS, row: v * ROWS, x: u * 2 - 1, y: v * 2 - 1 };
    };
    const onMove = (e: PointerEvent) => {
      if (!running) return;
      const at = locate(e);
      live.aimX = at.x;
      live.aimY = at.y;
      if (Math.hypot(at.col - live.lastTrail.x, (at.row - live.lastTrail.y) * 2) > 1.6) {
        live.sparks = [...live.sparks, trail(at.col, at.row, rand)];
        live.lastTrail = { x: at.col, y: at.row };
      }
      if (!live.drag) return;
      const dx = e.clientX - live.drag.x;
      live.spin = clamp(live.spin - dx * 0.07, -26, 26);
      live.drag = { x: e.clientX, moved: live.drag.moved + Math.abs(dx) };
    };
    const onDown = (e: PointerEvent) => {
      if (!running) return;
      live.drag = { x: e.clientX, moved: 0 };
      el.setPointerCapture(e.pointerId);
    };
    const onUp = (e: PointerEvent) => {
      const wasClick = live.drag !== null && live.drag.moved < CLICK_SLOP;
      live.drag = null;
      if (!wasClick) return;
      const at = locate(e);
      live.sparks = [...live.sparks, ...burst(at.col, at.row, rand)];
      live.spin += (live.spin < 0 ? -1 : 1) * 6;
      giveTip.current();
    };
    const onLeave = () => {
      live.aimX = 0;
      live.aimY = 0;
    };

    /** Anything the person does anywhere on the page. If it was asleep, it jumps. */
    const onLife = () => {
      live.activeAt = live.time;
      if (live.mood !== "asleep") return;
      live.mood = "startled";
      live.happyUntil = live.time + 1.6;
      say(live, crystal.awake);
    };
    const LIFE = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    for (const type of LIFE) window.addEventListener(type, onLife, { passive: true });
    if (wantsStill()) {
      live.typed = live.text.length;
      paintLine();
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onLeave);
    el.addEventListener("pointerleave", onLeave);
    /** It moves only on screen, and only if nothing asks for stillness (the system, or the pause button). */
    let inView = false;
    const sync = () => {
      const still = wantsStill();
      setAlive(!still);
      setRunning(inView && !still);
    };
    const unwatch = watchInView(el, (seen) => {
      inView = seen;
      sync();
    });
    const unlisten = onMotion(sync);
    sync();
    return () => {
      unwatch();
      unlisten();
      setRunning(false);
      for (const type of LIFE) window.removeEventListener(type, onLife);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onLeave);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [crystal, tips]);

  return (
    <div className={`${styles.wrap} ${className ?? ""}`}>
      <div
        ref={stage}
        className={styles.stage}
        data-alive={alive}
        role="img"
        aria-label={crystal.label}
      >
        <pre ref={body} className={styles.body} aria-hidden="true">{STILL_FRAME.body}</pre>
        <pre ref={edges} className={styles.edges} aria-hidden="true">{STILL_FRAME.edges}</pre>
        <pre ref={glow} className={styles.glow} aria-hidden="true">{STILL_FRAME.glow}</pre>
        <pre ref={face} className={styles.face} aria-hidden="true">{STILL_FRAME.face}</pre>
      </div>
      <p className={styles.caption} aria-hidden="true">
        <span className={styles.prompt}>&gt;</span> <span ref={caption}>{crystal.hello}</span>
        <span className={styles.caret} />
        <span ref={rest} className={styles.rest} />
      </p>
      <p className="visually-hidden" role="status">
        {spoken}
      </p>
      <button type="button" className={styles.tipButton} onClick={() => giveTip.current()}>
        {spoken ? tips.another : tips.give}
      </button>
    </div>
  );
}
