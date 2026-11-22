import { CATALOG } from "@/engine/catalog";
import { HERO, HONEST } from "@/engine/content";
import { WATCH } from "@/engine/watch";
import { REPO_URL } from "@/site";
import { Mascot } from "./Mascot";
import { TerminalDemo } from "./TerminalDemo";
import styles from "./Hero.module.css";

function formatDay(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

function lastCheck(): string {
  const dates = CATALOG.flatMap((i) => (i.verifiedAt ? [i.verifiedAt] : [])).sort();
  return dates.at(-1) ?? WATCH.checkedAt;
}

const FEED_SAMPLE = ["notion", "documents", "claude-in-chrome"] as const;

export function Hero() {
  const checked = lastCheck();
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.top}`}>
        <div className={styles.intro}>
          <Mascot size={88} alive className={styles.mascot} />
          <h1 id="hero-title" className={styles.title}>
            {HERO.title}
          </h1>
          <p className={styles.subtitle}>{HERO.subtitle}</p>
          <a className={`btn-primary ${styles.cta}`} href="#setup">
            Start my setup <span aria-hidden="true">↓</span>
          </a>
        </div>
        <TerminalDemo />
      </div>

      <div className={`wrap ${styles.band}`}>
        <div>
          <h2 className={styles.colTitle}>Always verified</h2>
          <p className={styles.colText}>Tools and commands change. We check them against the official docs, and say when.</p>
          <ul className={styles.feed}>
            <li>
              Claude Code {WATCH.claudeCodeVersion} followed by our watch
              <span>{formatDay(WATCH.checkedAt)}</span>
            </li>
            <li>
              {CATALOG.length} tools checked against their official docs
              <span>{formatDay(checked)}</span>
            </li>
            {FEED_SAMPLE.map((id) => {
              const item = CATALOG.find((i) => i.id === id);
              return item?.verifiedAt ? (
                <li key={id}>
                  {item.name}: setup steps confirmed
                  <span>{formatDay(item.verifiedAt)}</span>
                </li>
              ) : null;
            })}
          </ul>
        </div>

        <div>
          <h2 className={styles.colTitle}>Honest by design</h2>
          <ul className={styles.honest}>
            <li>
              Free and open source. Read every line on <a href={REPO_URL}>GitHub</a>.
            </li>
            {HONEST.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
