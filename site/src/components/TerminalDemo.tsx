"use client";

import { useEffect, useState } from "react";
import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG } from "@/engine/catalog";
import { useStill } from "./motion";
import styles from "./TerminalDemo.module.css";

const EXAMPLE = ARCHETYPES.find((a) => a.id === "organizer");
const ROW_IDS = ["home-base", "status-bar", ...(EXAMPLE?.picks ?? [])];
/** The demo plays a real profile from the catalog, so it never shows a tool Startite doesn't set up. */
const ROWS = ROW_IDS.flatMap((id) => CATALOG.find((i) => i.id === id)?.name ?? []);
const TICK_MS = 900;

type Status = "OK" | "Setting up" | "Waiting";

function statusAt(row: number, tick: number): Status {
  if (tick > row) return "OK";
  return tick === row ? "Setting up" : "Waiting";
}

/** Fake Claude Code window, like Ninite's installer screenshot. Static when reduced motion is on or the animations are paused. */
export function TerminalDemo() {
  const [tick, setTick] = useState<number>(ROWS.length);

  const still = useStill();

  useEffect(() => {
    if (still !== false) {
      setTick(ROWS.length);
      return;
    }
    setTick(0);
    const id = window.setInterval(() => setTick((t) => (t >= ROWS.length + 3 ? 0 : t + 1)), TICK_MS);
    return () => window.clearInterval(id);
  }, [still]);

  const done = Math.min(tick, ROWS.length);
  return (
    <figure className={styles.window} aria-label="Example: Claude setting itself up">
      <div className={styles.bar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.barTitle}>claude · ~/Claude</span>
      </div>
      <div className={styles.body}>
        <p className={styles.line}>
          <span className={styles.prompt}>&gt;</span> Hi Claude. I set this up with Startite…
        </p>
        <div className={styles.progress} aria-hidden="true">
          <span style={{ width: `${(done / ROWS.length) * 100}%` }} />
        </div>
        <table className={styles.table}>
          <colgroup>
            <col />
            <col className={styles.statusCol} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Setting up</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => {
              const s = statusAt(i, tick);
              return (
                <tr key={row}>
                  <td>{row}</td>
                  <td className={s === "OK" ? styles.ok : s === "Setting up" ? styles.busy : styles.wait}>{s}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className={styles.mode}>⏸ manual mode on</p>
      </div>
      <figcaption className={styles.caption}>Example: {EXAMPLE?.name ?? "a profile"}, set up by Claude</figcaption>
    </figure>
  );
}
