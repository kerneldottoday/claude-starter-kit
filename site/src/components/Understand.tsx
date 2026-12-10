import { CARDS } from "@/engine/content";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.css";

export function Understand() {
  return (
    <section id="understand" className="section" data-tone="blue" aria-labelledby="understand-title">
      <div className="wrap">
        <SectionHead id="understand-title" badge="?" eyebrow="How it works" title="Understand it in 2 minutes." />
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
