import type { PageText } from "@/i18n/en/page";
import { CONTACT_EMAIL, SUGGEST_URL } from "@/site";
import { Rich } from "./Rich";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.css";

export function Promises({ t }: { readonly t: PageText["promises"] }) {
  return (
    <section className="section" aria-labelledby="promises-title">
      <div className="wrap">
        <SectionHead id="promises-title" eyebrow={t.eyebrow} title={t.title} />
        <div className={styles.promisesGrid}>
          <ul className={styles.promises}>
            {t.list.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className={styles.card}>
            <h3>{t.suggestTitle}</h3>
            <p>{t.suggestBody}</p>
            <a className={`go-link ${styles.suggest}`} href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.suggestSubject)}`}>
              {t.suggestMail} <span aria-hidden="true">→</span>
            </a>
            <p>
              <Rich text={t.suggestIssue} links={{ issue: SUGGEST_URL }} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
