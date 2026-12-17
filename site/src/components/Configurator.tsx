"use client";

import { OS_NAME } from "@/engine/install";
import { fill } from "@/engine/text";
import { HANDBOOK_URL } from "@/site";
import { useRef, useState } from "react";
import { AboutYou } from "./AboutYou";
import { BeforeStart } from "./BeforeStart";
import { ToolPicker } from "./ToolPicker";
import { Result } from "./Result";
import { QuizDialog } from "./QuizDialog";
import { Rich } from "./Rich";
import { scrollToElement } from "./scroll";
import { SectionHead } from "./SectionHead";
import { useText } from "./TextProvider";
import { useConfigurator } from "./useConfigurator";
import styles from "./Configurator.module.css";

export function Configurator() {
  const c = useConfigurator();
  const t = useText().steps;
  const [revealed, setRevealed] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const pickerRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const reveal = () => {
    setRevealed(true);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  return (
    <>
      <section id="setup" className="section" aria-labelledby="step1">
        <div className="wrap">
          <SectionHead id="step1" eyebrow={t.one[0] ?? ""} title={t.one[1] ?? ""} />
          <BeforeStart device={c.device} shareUrl={c.shareUrl} />
          {c.fromLink ? (
            <p className={styles.fromLink} role="status">
              <Rich text={t.fromLink} />
            </p>
          ) : null}
          <AboutYou settings={c.state.settings} onPhone={c.device === "phone"} extras={c.extras} onChange={c.setSetting} />
          <p className={styles.quizHint}>
            {t.quizAsk}{" "}
            <button type="button" className={styles.linkButton} onClick={() => setQuizOpen(true)}>
              {t.quizLink} <span aria-hidden="true">→</span>
            </button>{" "}
            {t.quizAfter}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="step2" ref={pickerRef}>
        <div className="wrap">
          <SectionHead id="step2" eyebrow={t.two[0] ?? ""} title={t.two[1] ?? ""} />
          <ToolPicker os={c.state.settings.os} archetypes={c.state.archetypes} picks={c.profile.picks} onArchetype={c.chooseArchetype} onToggle={c.toggle} />
        </div>
      </section>

      <section className="section" aria-labelledby="step3">
        <div className="wrap">
          <SectionHead id="step3" eyebrow={t.three[0] ?? ""} title={t.three[1] ?? ""} />
          <div className={styles.go}>
            <button type="button" className={`btn-primary ${styles.bigCta}`} onClick={reveal} aria-expanded={revealed} aria-controls="result">
              {t.show}
            </button>
            <p className={styles.recap}>
              {fill(t.recap, { n: c.profile.picks.length, os: OS_NAME[c.state.settings.os] })}
            </p>
          </div>
          <noscript>
            <p className={styles.noscript}>
              <Rich text={t.noscript} links={{ handbook: HANDBOOK_URL }} />
            </p>
          </noscript>
          {revealed ? (
            <div id="result" ref={resultRef} tabIndex={-1} className={styles.resultWrap}>
              <Result profile={c.profile} prompt={c.prompt} summary={c.summary} device={c.device} shareUrl={c.shareUrl} />
            </div>
          ) : null}
        </div>
      </section>

      <QuizDialog
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onDone={(answers) => {
          c.applyQuiz(answers);
          setQuizOpen(false);
          if (pickerRef.current) scrollToElement(pickerRef.current);
        }}
      />
    </>
  );
}
