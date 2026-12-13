"use client";

// Adapted for Startite from Yankel's linefield kit (ORDAN demo, written for him): video and text scenes left out,
// and it follows the page's "Pause animations" button as well as reduced motion.
import { useEffect, useRef } from "react";
import { onMotion, wantsStill } from "../motion";
import { dispose, hexToRgb, onRestore, renderLines, setVisible } from "./engine";
import { SCENES, type SceneName } from "./scenes";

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

/** A scene drawn in vertical lines. Decorative: hidden from screen readers. Grows in once, then sways gently. */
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
      draw(sctx, source.width, source.height, t);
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

    size();
    io.observe(canvas);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      stopMotion();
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
