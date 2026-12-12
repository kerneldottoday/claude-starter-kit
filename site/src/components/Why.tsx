import { FAQ } from "@/engine/content";
import { REPO_URL } from "@/site";
import { SectionHead } from "./SectionHead";
import { CrystalStage } from "./CrystalStage";
import { GithubMark } from "./GithubMark";
import styles from "./Sections.module.css";
import extras from "./Extras.module.css";

export function Why() {
  return (
    <section id="faq" className="section" aria-labelledby="why-title">
      <div className="wrap">
        <SectionHead id="why-title" eyebrow="Made for a friend" title="Why Startite" />
        <div className={styles.why}>
          <div className={styles.story}>
            <p>
              It started with a friend who had never opened a terminal and wanted to learn AI. Every guide we found assumed
              you were a developer. So we wrote a handbook for beginners, then a single prompt that sets everything up.
            </p>
            <p>
              Startite is that prompt, made for anyone: you pick what you want, Claude does the setup, and you
              learn the three ideas that matter (memory, save, context) on the way.
            </p>
          </div>
          <div>
            <h3 className={styles.leftTitle}>Questions</h3>
            {FAQ.map((f) => (
              <details key={f.id} className={styles.faq}>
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


/** The last word of the page: the promise of open source, and the mascot (a 3D crystal in characters, to play with), right above the footer. */
export function Ready() {
  return (
    <section className={`wrap ${styles.ready}`} aria-labelledby="ready-title">
      <div>
        <p className="label">Open source</p>
        <h2 id="ready-title">Free and open source.</h2>
        <p className={styles.readyLead}>Every line of Startite is on GitHub. Read it before you paste anything.</p>
        <div className={styles.readyActions}>
          <a className="btn-primary" href={REPO_URL}>
            <GithubMark size={16} />
            View on GitHub
          </a>
          <a className="btn-secondary" href="#setup">
            Start my setup <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
      <CrystalStage />
    </section>
  );
}
