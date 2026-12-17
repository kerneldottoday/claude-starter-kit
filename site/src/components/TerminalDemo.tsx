"use client";

import { useEffect, useState } from "react";
import { ARCHETYPES } from "@/engine/archetypes";
import { fill } from "@/engine/text";
import { useStill } from "./motion";
import { useSite } from "./TextProvider";
import styles from "./TerminalDemo.module.css";

/** The demo plays a real profile from the catalog, so it never shows a tool Startite doesn't set up. */
const EXAMPLE_ID = "organizer";
const ROWS = ["home-base", "status-bar", ...(ARCHETYPES.find((a) => a.id === EXAMPLE_ID)?.picks ?? [])];
const TICK_MS = 900;

type Status = "ok" | "busy" | "wait";

function statusAt(row: number, tick: number): Status {
  if (tick > row) return "ok";
  return tick === row ? "busy" : "wait";
}

/** Fake Claude Code window, like Ninite's installer screenshot. Static when reduced motion is on or the animations are paused. */
export function TerminalDemo() {
  const [tick, setTick] = useState<number>(ROWS.length);

  const still = useStill();
  const { t, catalog, archetypes } = useSite();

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
    <figure className={styles.window} aria-label={t.demo.label}>
      <div className={styles.bar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.barTitle}>claude · ~/Claude</span>
      </div>
      <div className={styles.body}>
        <p className={styles.line}>
          <span className={styles.prompt}>&gt;</span> {t.demo.hello}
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
              <th scope="col">{t.demo.settingUp}</th>
              <th scope="col">{t.demo.status}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => {
              const s = statusAt(i, tick);
              return (
                <tr key={row}>
                  <td>{catalog.find((item) => item.id === row)?.name}</td>
                  <td className={styles[s]}>{t.demo[s]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className={styles.mode}>⏸ manual mode on</p>
      </div>
      <figcaption className={styles.caption}>{fill(t.demo.caption, { name: archetypes.find((a) => a.id === EXAMPLE_ID)?.name ?? "" })}</figcaption>
    </figure>
  );
}
