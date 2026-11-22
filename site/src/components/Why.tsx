import { FAQ } from "@/engine/content";
import styles from "./Sections.module.css";

export function Why() {
  return (
    <section id="faq" className="section" aria-labelledby="why-title">
      <div className={`wrap ${styles.why}`}>
        <div>
          <h2 id="why-title" className={styles.leftTitle}>
            Why Promptite
          </h2>
          <p>
            It started with a friend who had never opened a terminal and wanted to learn AI. Every guide we found assumed
            you were a developer. So we wrote a handbook for beginners, then a single prompt that sets everything up.
          </p>
          <p>
            Promptite is that prompt, made for anyone: you pick what you want, Claude does the setup, and you
            learn the three ideas that matter (memory, save, context) on the way.
          </p>
        </div>
        <div>
          <h2 className={styles.leftTitle}>Questions</h2>
          {FAQ.map((f) => (
            <details key={f.id} className={styles.faq}>
              <summary>{f.title}</summary>
              <p>{f.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
