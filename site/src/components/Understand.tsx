import type { PageText } from "@/i18n/en/page";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.css";

export function Understand({ t }: { readonly t: PageText["understand"] }) {
  return (
    <section id="understand" className="section" aria-labelledby="understand-title">
      <div className="wrap">
        <SectionHead id="understand-title" eyebrow={t.eyebrow} title={t.title} />
        <div className={styles.cards}>
          {t.cards.map((c) => (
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
