import { PROMISES } from "@/engine/content";
import { CONTACT_EMAIL, SUGGEST_URL } from "@/site";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.css";

export function Promises() {
  return (
    <section className="section" data-tone="green" aria-labelledby="promises-title">
      <div className="wrap">
        <SectionHead id="promises-title" badge="✓" eyebrow="What you can count on" title="Startite will" />
        <div className={styles.promisesGrid}>
          <ul className={styles.promises}>
            {PROMISES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <aside className={styles.card}>
            <h3>Suggest a tool</h3>
            <p>We only add tools that are official, useful to beginners, and free to start.</p>
            <a className={`go-link ${styles.suggest}`} href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("A tool for Startite")}`}>
              Suggest one by email <span aria-hidden="true">→</span>
            </a>
            <p>
              Have a GitHub account? <a href={SUGGEST_URL}>Open an issue</a> instead.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
