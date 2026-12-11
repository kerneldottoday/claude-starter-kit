import { FAQ } from "@/engine/content";
import { REPO_URL } from "@/site";
import { SectionHead } from "./SectionHead";
import styles from "./Sections.module.css";
import extras from "./Extras.module.css";

export function Why() {
  return (
    <section id="faq" className="section" aria-labelledby="why-title">
      <div className="wrap">
        <SectionHead id="why-title" badge="♥" eyebrow="Made for a friend" title="Why Startite" />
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

const GITHUB_MARK =
  "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z";

/** The last word of the page: one lit title, one button to the source code. */
export function Ready() {
  return (
    <section className={styles.ready} aria-labelledby="ready-title">
      <h2 id="ready-title">Free and open source.</h2>
      <a className={styles.github} href={REPO_URL}>
        <svg width="30" height="30" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d={GITHUB_MARK} />
        </svg>
        GitHub
      </a>
    </section>
  );
}
