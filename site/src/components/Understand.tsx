import { CARDS } from "@/engine/content";
import styles from "./Sections.module.css";

export function Understand() {
  return (
    <section id="understand" className="section" aria-labelledby="understand-title">
      <div className="wrap">
        <h2 id="understand-title" className="section-title">
          Understand it in 2 minutes
        </h2>
        <div className={styles.cards}>
          {CARDS.map((c) => (
            <article key={c.id} className={styles.card}>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
