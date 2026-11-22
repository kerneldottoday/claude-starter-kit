import { PROMISES } from "@/engine/content";
import { SUGGEST_URL } from "@/site";
import styles from "./Sections.module.css";

export function Promises() {
  return (
    <section className="section" aria-labelledby="promises-title">
      <div className={`wrap ${styles.promisesGrid}`}>
        <div>
          <h2 id="promises-title" className={styles.leftTitle}>
            Promptite will
          </h2>
          <ul className={styles.promises}>
            {PROMISES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <aside>
          <h2 className={styles.leftTitle}>Suggest a tool</h2>
          <p className="muted">We only add tools that are official, useful to beginners, and free to start.</p>
          <a className={styles.suggest} href={SUGGEST_URL}>
            Suggest one on GitHub →
          </a>
        </aside>
      </div>
    </section>
  );
}
