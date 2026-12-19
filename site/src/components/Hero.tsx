import { CATALOG } from "@/engine/catalog";
import { faqAnchor, HAVE_APP, type Card } from "@/engine/content";
import { checkSpan } from "@/engine/freshness";
import { fill } from "@/engine/text";
import type { Language } from "@/engine/types";
import { WATCH } from "@/engine/watch";
import { formatDay } from "@/i18n/dates";
import type { PageText } from "@/i18n/en/page";
import { localizeCatalog } from "@/i18n/localize";
import { TEXTS, type SiteText } from "@/i18n/texts";
import { REPO_URL } from "@/site";
import { LineCanvas } from "./linefield/LineCanvas";
import { MotionToggle } from "./MotionToggle";
import { Rich } from "./Rich";
import { SectionHead } from "./SectionHead";
import { TerminalDemo } from "./TerminalDemo";
import styles from "./Hero.module.css";

/** The oldest and the latest check, never only the flattering one. */
function checkedBetween({ page, app }: SiteText): string {
  const span = checkSpan(CATALOG);
  if (!span) return page.verified.never;
  const [from, to] = [formatDay(span.oldest, app.dates), formatDay(span.latest, app.dates)];
  return from === to ? to : fill(page.verified.between, { from, to });
}

const FEED_SAMPLE = ["notion", "documents", "claude-in-chrome"] as const;

/** The title breaks after its comma: "Set up Claude for you," then "in one prompt." */
function titleLines(title: string): readonly string[] {
  const comma = title.indexOf(", ");
  return comma > 0 ? [title.slice(0, comma + 1), title.slice(comma + 2)] : [title];
}

interface IntroProps {
  readonly t: PageText["hero"];
  readonly start: string;
}

function Intro({ t, start }: IntroProps) {
  const lines = titleLines(t.title);
  return (
    <div className={`wrap ${styles.intro}`}>
      <p className={`label ${styles.eyebrow}`}>{t.eyebrow}</p>
      <h1 id="hero-title" className={styles.title}>
        {lines.map((line, i) => (
          <span key={line} className={styles.line}>
            {line}
            {i === lines.length - 1 ? "." : " "}
          </span>
        ))}
      </h1>
      <p className={styles.subtitle}>{t.subtitle}</p>
      <div className={styles.actions}>
        <a className="btn-primary" href="#setup">
          {start} <span aria-hidden="true">↓</span>
        </a>
        <a className={styles.how} href="#understand">
          {t.how} <span aria-hidden="true">→</span>
        </a>
      </div>
      <p className={styles.proof}>{t.proof}</p>
      <p className={styles.haveApp}>
        {t.haveApp}{" "}
        <a className="go-link" href={`#${faqAnchor(HAVE_APP)}`}>
          {t.haveAppLink} <span aria-hidden="true">→</span>
        </a>
      </p>
    </div>
  );
}

/** What we check and when, next to a Claude window doing the setup. */
export function Verified({ lang }: { readonly lang: Language }) {
  const text = TEXTS[lang];
  const t = text.page.verified;
  const catalog = localizeCatalog(CATALOG, text.app);
  const day = (iso: string) => formatDay(iso, text.app.dates);
  return (
    <section className="section" aria-labelledby="verified-title">
      <div className="wrap">
        <SectionHead id="verified-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className={styles.split}>
          <div>
            <ul className={styles.feed}>
              <li>
                {fill(t.changelog, { version: WATCH.claudeCodeVersion })}
                <span>{day(WATCH.checkedAt)}</span>
              </li>
              <li>
                {fill(t.tools, { n: CATALOG.length })}
                <span>{checkedBetween(text)}</span>
              </li>
              {FEED_SAMPLE.map((id) => {
                const item = catalog.find((i) => i.id === id);
                return item?.verifiedAt ? (
                  <li key={id}>
                    {fill(t.confirmed, { name: item.name })}
                    <span>{day(item.verifiedAt)}</span>
                  </li>
                ) : null;
              })}
            </ul>
            <ul className={styles.honest}>
              <li>
                <Rich text={t.source} links={{ repo: REPO_URL }} />
              </li>
              {t.honest.map((line) => (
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

interface HeroProps {
  readonly t: PageText["hero"];
  readonly steps: readonly Card[];
  readonly start: string;
}

/** The opening screen: a lake at dawn, the promise, then the three steps in a band of hairlines. */
export function Hero({ t, steps, start }: HeroProps) {
  return (
    <>
      <section className={styles.stage} aria-labelledby="hero-title">
        {/* The crystal drawn in lines (13/12). REVIVE the video: put back <HeroVideo className={styles.video} /> and the
            shade in a .media block, and the preload of /media/hero-crystal.webp (see git history). */}
        <div className={styles.branch} aria-hidden="true">
          <LineCanvas scene="heroCrystal" fg="#ff8db3" cell={[3, 3]} edgeTop={0.25} edgeBottom={0.2} className={styles.branchCanvas ?? ""} />
        </div>
        <Intro t={t} start={start} />
        <MotionToggle className={styles.motion} />
      </section>
      <div className="wrap">
        <ol className={styles.steps} aria-label={t.stepsLabel}>
          {steps.map((step, i) => (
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
