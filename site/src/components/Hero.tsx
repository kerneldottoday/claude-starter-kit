import { CATALOG } from "@/engine/catalog";
import { HERO, HONEST, STEPS } from "@/engine/content";
import { checkSpan } from "@/engine/freshness";
import { WATCH } from "@/engine/watch";
import { REPO_URL } from "@/site";
import { Mascot } from "./Mascot";
import { SectionHead } from "./SectionHead";
import { TerminalDemo } from "./TerminalDemo";
import styles from "./Hero.module.css";

function formatDay(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

/** The oldest and the latest check, never only the flattering one. */
function checkedBetween(): string {
  const span = checkSpan(CATALOG);
  if (!span) return "not checked yet";
  return span.oldest === span.latest ? formatDay(span.latest) : `between ${formatDay(span.oldest)} and ${formatDay(span.latest)}`;
}

const FEED_SAMPLE = ["notion", "documents", "claude-in-chrome"] as const;
/** The title without its last words, which get the marker. */
const TITLE_START = HERO.title.endsWith(HERO.marked) ? HERO.title.slice(0, -HERO.marked.length) : `${HERO.title} `;
const TITLE_END = HERO.title.endsWith(HERO.marked) ? HERO.marked : "";

function Intro() {
  return (
    <div className={styles.intro}>
      <Mascot size={84} alive className={styles.logo} />
      <p className={styles.eyebrow}>{HERO.eyebrow}</p>
      <h1 id="hero-title" className={styles.title}>
        {TITLE_START}
        {TITLE_END ? <span className={styles.marked}>{TITLE_END}</span> : null}
      </h1>
      <p className={styles.subtitle}>{HERO.subtitle}</p>
      <a className={`btn-primary ${styles.cta}`} href="#setup">
        Start my setup <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}

/** What we check and when, next to a Claude window doing the setup. */
export function Verified() {
  return (
    <section className="section" data-tone="violet" aria-labelledby="verified-title">
      <div className="wrap">
        <SectionHead id="verified-title" badge=">_" eyebrow="Always verified" title="Honest by design." />
        <div className={styles.split}>
          <div>
            <p className={styles.lead}>Tools and commands change. We check them against the official docs, and say when.</p>
            <ul className={styles.feed}>
              <li>
                Claude Code changelog read up to {WATCH.claudeCodeVersion}
                <span>{formatDay(WATCH.checkedAt)}</span>
              </li>
              <li>
                {CATALOG.length} tools checked against their official docs
                <span>{checkedBetween()}</span>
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
            <ul className={styles.honest}>
              <li>
                Free and open source. Read every line on <a href={REPO_URL}>GitHub</a>.
              </li>
              {HONEST.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <TerminalDemo />
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <>
      <section className={styles.stage} aria-labelledby="hero-title">
        <div className={styles.pin}>
          <Intro />
          <ol className={styles.captions}>
            {STEPS.map((step, i) => (
              <li key={step.id}>
                <strong>
                  <span>{i + 1}.</span> {step.title}
                </strong>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <p className={`wrap ${styles.statement}`}>
        A setup for Claude Code. <br />
        Made only of <strong>official tools</strong>, each <strong>checked against its docs</strong>.
      </p>

    </>
  );
}
