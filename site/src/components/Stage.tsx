"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { clamp01 } from "@/scene/pose";
import { createScene } from "@/scene/scene";
import styles from "./Hero.module.css";

interface StageProps {
  readonly labelledBy: string;
  readonly children: ReactNode;
}

/** Past this point the title has faded out (see .intro in Hero.module.css): it is then hidden from the keyboard too. */
const TITLE_GONE = 0.2;

/** How far the page has scrolled through the stage: 0 at its top, 1 when its last screen is reached. */
function scrolled(stage: HTMLElement): number {
  const box = stage.getBoundingClientRect();
  const travel = box.height - window.innerHeight;
  return travel > 0 ? clamp01(-box.top / travel) : 0;
}

/**
 * The hero. With WebGL and motion allowed it becomes a pinned scene: the shards join into one crystal as you scroll.
 * Otherwise it stays one still screen with the flat logo, and nothing is lost.
 */
export function Stage({ labelledBy, children }: StageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = still ? null : createScene(canvas);
    if (!scene) {
      stage.dataset.live = "off";
      return;
    }
    stage.dataset.live = "on";

    let frame = 0;
    let visible = false;
    let far = false;
    const draw = (ms: number) => {
      const progress = scrolled(stage);
      stage.style.setProperty("--p", progress.toFixed(4));
      if (progress > TITLE_GONE !== far) {
        far = !far;
        stage.toggleAttribute("data-far", far);
      }
      scene.render(progress, ms / 1000);
      frame = visible ? requestAnimationFrame(draw) : 0;
    };
    const watcher = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    watcher.observe(stage);

    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
      scene.dispose();
      stage.removeAttribute("data-live");
      stage.removeAttribute("data-far");
    };
  }, []);

  return (
    <section ref={stageRef} className={styles.stage} aria-labelledby={labelledBy}>
      <div className={styles.pin}>
        <div className={styles.halo} aria-hidden="true" />
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}
