"use client";

// Adapted for Startite from Yankel's linefield kit (ORDAN demo, written for him): video and text scenes left out,
// and it follows the page's "Pause animations" button as well as reduced motion.
import { useEffect, useRef } from "react";
import { onMotion, wantsStill } from "../motion";
import { dispose, hexToRgb, onRestore, renderLines, setVisible } from "./engine";
import { REST, SCENES, type Pointer, type SceneName } from "./scenes";

interface LineCanvasProps {
  readonly scene: SceneName;
  readonly fg?: string;
  readonly cell?: readonly [number, number];
  readonly edgeTop?: number;
  readonly edgeBottom?: number;
  readonly gamma?: number;
  readonly className?: string;
}

const FRAME_MS = 1000 / 40;
const GROW_MS = 1600;
const STILL_TIME = 3;
/** How fast the drawing catches up with the pointer, per frame (0..1). */
const FOLLOW = 0.12;
const GEM: Readonly<{ x: number; y: number; r: number }> = { x: 0.68, y: 0.45, r: 0.28 };

/** A scene drawn in vertical lines. Decorative: hidden from screen readers. Grows in once, then moves gently and leans toward the pointer. */
export function LineCanvas({ scene, fg = "#ff8db3", cell = [4, 3], edgeTop = 0, edgeBottom = 0, gamma = 1, className }: LineCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [cw, ch] = cell;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = SCENES[scene];
    const source = document.createElement("canvas");
    const sctx = source.getContext("2d");
    if (!sctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rgb = hexToRgb(fg);
    let still = wantsStill();
    let visible = false;
    let raf = 0;
    let last = 0;
    let shownAt = 0;
    const start = performance.now();
    let ptr: Pointer = REST;
    let aim: Pointer = REST;

    // The drawing leans toward the pointer: where it is over the canvas, and how close to the gem.
    const onPointer = (e: PointerEvent): void => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const near = Math.max(0, 1 - Math.hypot(x - GEM.x, (y - GEM.y) * (r.height / r.width)) / GEM.r);
      aim = { x: Math.min(1.4, Math.max(-0.6, x)), y: Math.min(1.3, Math.max(-0.3, y)), near };
    };
    const onLeave = (): void => {
      aim = REST;
    };

    const size = (): void => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      const unit = Math.max(cw, ch);
      source.width = Math.max(1, Math.ceil(w / unit));
      source.height = Math.max(1, Math.ceil(h / unit));
    };

    const frame = (now: number): void => {
      const growing = !still && shownAt > 0 && now - shownAt < GROW_MS;
      raf = visible && (!still || growing) ? requestAnimationFrame(frame) : 0;
      if (!visible) return;
      if (now - last < FRAME_MS && raf) return;
      last = now;
      const rv = still ? 1 : shownAt ? Math.min(1, (now - shownAt) / GROW_MS) : 0;
      const t = still ? STILL_TIME : (now - start) / 1000;
      if (!still) ptr = { x: ptr.x + (aim.x - ptr.x) * FOLLOW, y: ptr.y + (aim.y - ptr.y) * FOLLOW, near: ptr.near + (aim.near - ptr.near) * FOLLOW };
      draw(sctx, source.width, source.height, t, still ? REST : ptr);
      const done = renderLines(source, canvas, { fg: rgb, cell: [cw, ch], reveal: 1 - Math.pow(1 - rv, 3), edgeTop, edgeBottom, gamma, time: t }, dpr);
      if (!done && !raf && visible) raf = requestAnimationFrame(frame);
      onRestore(canvas, () => {
        if (!raf && visible) raf = requestAnimationFrame(frame);
      });
    };

    const restart = (): void => {
      cancelAnimationFrame(raf);
      raf = visible ? requestAnimationFrame(frame) : 0;
    };
    const stopMotion = onMotion(() => {
      still = wantsStill();
      restart();
    });
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e?.isIntersecting ?? false;
        setVisible(canvas, visible);
        if (visible && !shownAt) shownAt = performance.now();
        restart();
      },
      { rootMargin: "120px 0px" },
    );
    const ro = new ResizeObserver(() => {
      size();
      restart();
    });

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    size();
    io.observe(canvas);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      stopMotion();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [scene, fg, cw, ch, edgeTop, edgeBottom, gamma]);

  useEffect(() => {
    const canvas = ref.current;
    return () => {
      if (canvas) dispose(canvas);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
