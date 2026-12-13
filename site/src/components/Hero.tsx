import { CATALOG } from "@/engine/catalog";
import { HERO, HONEST, STEPS } from "@/engine/content";
import { checkSpan } from "@/engine/freshness";
import { WATCH } from "@/engine/watch";
import { REPO_URL } from "@/site";
import { LineCanvas } from "./linefield/LineCanvas";
import { MotionToggle } from "./MotionToggle";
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
/** The title breaks after its comma: "Set up Claude for you," then "in one prompt." */
const COMMA = HERO.title.indexOf(", ");
const TITLE_LINES = COMMA > 0 ? [HERO.title.slice(0, COMMA + 1), HERO.title.slice(COMMA + 2)] : [HERO.title];

function Intro() {
  return (
    <div className={`wrap ${styles.intro}`}>
      <p className={`label ${styles.eyebrow}`}>{HERO.eyebrow}</p>
      <h1 id="hero-title" className={styles.title}>
        {TITLE_LINES.map((line, i) => (
          <span key={line} className={styles.line}>
            {line}
            {i === TITLE_LINES.length - 1 ? "." : " "}
          </span>
        ))}
      </h1>
      <p className={styles.subtitle}>{HERO.subtitle}</p>
      <div className={styles.actions}>
        <a className="btn-primary" href="#setup">
          Start my setup <span aria-hidden="true">↓</span>
        </a>
        <a className="btn-secondary" href="#understand">
          How it works
        </a>
      </div>
      <p className={styles.proof}>{HERO.proof}</p>
    </div>
  );
}

/** What we check and when, next to a Claude window doing the setup. */
export function Verified() {
  return (
    <section className="section" aria-labelledby="verified-title">
      <div className="wrap">
        <SectionHead id="verified-title" eyebrow="Always verified" title="Honest by design." lead="Tools and commands change. We check them against the official docs, and say when." />
        <div className={styles.split}>
          <div>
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

/** The opening screen: a lake at dawn, the promise, then the three steps in a band of hairlines. */
export function Hero() {
  return (
    <>

      <section className={styles.stage} aria-labelledby="hero-title">
        {/* The crystal drawn in lines (13/12). REVIVE the video: put back <HeroVideo className={styles.video} /> and the
            shade in a .media block, and the preload of /media/hero-crystal.webp (see git history). */}
        <div className={styles.branch} aria-hidden="true">
          <LineCanvas scene="heroCrystal" fg="#ff8db3" cell={[3, 3]} edgeTop={0.25} edgeBottom={0.2} className={styles.branchCanvas ?? ""} />
        </div>
        <Intro />
        <MotionToggle className={styles.motion} />
      </section>
      <div className="wrap">
        <ol className={styles.steps} aria-label="How it goes">
          {STEPS.map((step, i) => (
            <li key={step.id}>
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
