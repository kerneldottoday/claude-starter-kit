"use client";

import { useEffect, useRef, useState } from "react";
import { Mascot } from "./Mascot";
import { useStill, watchInView } from "./motion";
import styles from "./Footer.module.css";

const WORD = "Startite";
type Stage = "still" | "waiting" | "in";

/**
 * The name at the bottom of the footer. When the footer comes into view, the letters rise one by one
 * from under the edge; then a glint crosses them now and then, and the crystal floats and blinks.
 * Without script or with reduced motion, it simply stands there.
 */
export function GiantLogo() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>("still");
  /** Once the letters have been seen standing, they don't go back under the edge: a resume only brings the glint back. */
  const shown = useRef(false);
  const still = useStill();

  useEffect(() => {
    const el = ref.current;
    if (!el || still === null) return;
    if (still) {
      shown.current = true;
      setStage("still");
      return;
    }
    if (shown.current) {
      setStage("in");
      return;
    }
    setStage("waiting");
    const unwatch = watchInView(el, (inView) => {
      if (!inView) return;
      shown.current = true;
      setStage("in");
      unwatch();
    });
    return unwatch;
  }, [still]);

  return (
    <div ref={ref} className={styles.giant} data-stage={stage} aria-hidden="true">
      <span className={styles.rise} style={{ ["--i" as string]: 0 }}>
        <Mascot size={64} alive={stage === "in"} className={styles.giantMark} />
      </span>
      {[...WORD].map((ch, i) => (
        <span key={`${ch}${i}`} className={styles.rise} style={{ ["--i" as string]: i + 1 }}>
          {ch}
        </span>
      ))}
      <span className={styles.glint} />
    </div>
  );
}
