import { burstPetals, glyphAt, gustPetals, rainDrops, stepPetals, stepRain, TAIL, type Petal } from "@/engine/fx";
import { seeded } from "@/engine/sparks";
import { onMotion, wantsStill } from "./motion";

const TONES = ["#ff3d7f", "#ff8db3", "#ffd1e0"] as const;
const PETAL_S = 2.4;
const RAIN_S = 2.6;
const FADE_S = 0.5;
const CELL = { w: 15, h: 19 } as const;
const MAX_STEP = 0.05;

type Draw = (ctx: CanvasRenderingContext2D, dt: number, age: number) => void;

/** A canvas over the page for `seconds`, then gone. Clicks go through it. Nothing at all when the person wants things still. */
function overlay(seconds: number, draw: Draw): void {
  if (wantsStill()) return;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:30;pointer-events:none";
  document.body.append(canvas);
  const from = performance.now();
  let last = from;
  let raf = 0;
  const end = (): void => {
    cancelAnimationFrame(raf);
    unlisten();
    canvas.remove();
  };
  const unlisten = onMotion(() => {
    if (wantsStill()) end();
  });
  const frame = (now: number): void => {
    const age = (now - from) / 1000;
    if (age > seconds) {
      end();
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    draw(ctx, Math.min(MAX_STEP, Math.max(0, (now - last) / 1000)), age);
    last = now;
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal): void {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.globalAlpha = Math.min(1, (p.life / p.span) * 2.5);
  ctx.fillStyle = TONES[Math.floor(p.tone * TONES.length)] ?? TONES[0];
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.quadraticCurveTo(p.size, 0, 0, p.size);
  ctx.quadraticCurveTo(-p.size * 0.7, 0, 0, -p.size);
  ctx.fill();
  ctx.restore();
}

function fly(first: readonly Petal[], weight: number): void {
  let petals = first;
  overlay(PETAL_S, (ctx, dt) => {
    petals = stepPetals(petals, dt, weight);
    for (const p of petals) drawPetal(ctx, p);
  });
}

/** Petals thrown from the middle of an element: the prompt is copied. */
export function celebrate(from: Element): void {
  const box = from.getBoundingClientRect();
  fly(burstPetals(box.left + box.width / 2, box.top + box.height / 2, seeded(Date.now())), 1);
}

/** The wind that clears the page. */
export function gust(): void {
  fly(gustPetals(window.innerWidth, window.innerHeight, seeded(Date.now())), 0);
}

/** Pink characters, for someone who knows the terminal. A dark veil keeps them readable over the page; it comes and goes once, without a flash. */
export function rain(): void {
  let drops = rainDrops(Math.ceil(window.innerWidth / CELL.w), seeded(Date.now()));
  overlay(RAIN_S, (ctx, dt, age) => {
    drops = stepRain(drops, dt);
    const strength = Math.min(1, age / FADE_S, (RAIN_S - age) / FADE_S);
    ctx.globalAlpha = 0.62 * strength;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.font = "15px ui-monospace, 'Cascadia Mono', Menlo, monospace";
    for (const d of drops) {
      const head = Math.floor(d.head);
      for (let i = 0; i < TAIL; i++) {
        const row = head - i;
        if (row < 0) break;
        ctx.globalAlpha = strength * (1 - i / TAIL);
        ctx.fillStyle = i === 0 ? "#fff" : "#ff8db3";
        ctx.fillText(glyphAt(d.column, row), d.column * CELL.w, row * CELL.h);
      }
    }
  });
}
