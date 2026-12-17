"use client";

import { useEffect, useState } from "react";
import { isPaused, onMotion, prefersStill, setPaused } from "./motion";
import { useText } from "./TextProvider";
import styles from "./MotionToggle.module.css";

type State = "hidden" | "playing" | "paused";

/**
 * One button to stop everything that moves by itself (the video, the crystal, the glint, the demo), and to start it again.
 * Not shown when the system already asks for reduced motion: nothing moves then.
 */
export function MotionToggle({ className }: { readonly className?: string | undefined }) {
  const [state, setState] = useState<State>("hidden");
  const t = useText().motion;

  useEffect(() => {
    if (prefersStill()) return;
    const read = () => setState(isPaused() ? "paused" : "playing");
    if (isPaused()) setPaused(true);
    read();
    return onMotion(read);
  }, []);

  if (state === "hidden") return null;
  const paused = state === "paused";
  return (
    <button type="button" className={`${styles.toggle} ${className ?? ""}`} onClick={() => setPaused(!paused)}>
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        {paused ? <path d="M2.5 1.2v9.6L10.5 6z" fill="currentColor" /> : <path d="M2 1.5h3v9H2zM7 1.5h3v9H7z" fill="currentColor" />}
      </svg>
      {paused ? t.play : t.pause}
    </button>
  );
}
