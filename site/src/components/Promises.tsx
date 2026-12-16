import { PROMISES } from "@/engine/content";
import { CONTACT_EMAIL, SUGGEST_URL } from "@/site";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.css";

export function Promises() {
  return (
    <section className="section" aria-labelledby="promises-title">
      <div className="wrap">
        <SectionHead id="promises-title" eyebrow="What you can count on" title="Startite will" />
        <div className={styles.promisesGrid}>
          <ul className={styles.promises}>
            {PROMISES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className={styles.card}>
            <h3>Suggest a tool</h3>
            <p>We add tools that are useful to beginners, free to start, and made by someone we can name. Community tools get their own shelf.</p>
            <a className={`go-link ${styles.suggest}`} href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("A tool for Startite")}`}>
              Suggest one by email <span aria-hidden="true">→</span>
            </a>
            <p>
              Have a GitHub account? <a href={SUGGEST_URL}>Open an issue</a> instead.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
