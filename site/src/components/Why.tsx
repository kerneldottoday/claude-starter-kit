import { faqAnchor } from "@/engine/content";
import type { PageText } from "@/i18n/en/page";
import { REPO_URL } from "@/site";
import { SectionHead } from "./SectionHead";
import { CrystalStage } from "./CrystalStage";
import { GithubMark } from "./GithubMark";
import styles from "./Sections.module.css";
import extras from "./Extras.module.css";

export function Why({ t }: { readonly t: PageText["why"] }) {
  return (
    <section id="faq" className="section" aria-labelledby="why-title">
      <div className="wrap">
        <SectionHead id="why-title" eyebrow={t.eyebrow} title={t.title} />
        <div className={styles.why}>
          <div className={styles.story}>
            {t.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div>
            <h3 className={styles.leftTitle}>{t.questions}</h3>
            {t.faq.map((f) => (
              <details key={f.id} id={faqAnchor(f.id)} className={styles.faq}>
                <summary>{f.title}</summary>
                <p>{f.body}</p>
                {f.link ? (
                  <a className={`go-link ${extras.faqLink}`} href={f.link.href}>
                    {f.link.label} <span aria-hidden="true">→</span>
                  </a>
                ) : null}
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ReadyProps {
  readonly t: PageText["ready"];
  readonly start: string;
}

/** The last word of the page: the promise of open source, and the mascot (a 3D crystal in characters, to play with), right above the footer. */
export function Ready({ t, start }: ReadyProps) {
  return (
    <section className={`wrap ${styles.ready}`} aria-labelledby="ready-title">
      <div>
        <p className="label">{t.eyebrow}</p>
        <h2 id="ready-title">{t.title}</h2>
        <p className={styles.readyLead}>{t.lead}</p>
        <div className={styles.readyActions}>
          <a className="btn-primary" href={REPO_URL}>
            <GithubMark size={16} />
            {t.view}
          </a>
          <a className="btn-secondary" href="#setup">
            {start} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
      <CrystalStage />
    </section>
  );
}
